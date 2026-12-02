"""Repackage the supplied H.264 MOV as a fast-start MP4 without re-encoding."""
from pathlib import Path
import shutil
import struct

ROOT = Path(__file__).resolve().parent.parent
source = ROOT / 'interviews/college_student.mov'
output = ROOT / 'interviews/college_student.mp4'

def atoms(data, start=0, end=None):
    end = len(data) if end is None else end
    while start < end:
        size, kind = struct.unpack_from('>I4s', data, start)
        header = 8
        if size == 1:
            size = struct.unpack_from('>Q', data, start + 8)[0]
            header = 16
        elif size == 0:
            size = end - start
        assert size >= header and start + size <= end
        yield start, size, kind, header
        start += size

with source.open('rb') as stream:
    top = []
    while stream.tell() < source.stat().st_size:
        start = stream.tell()
        size, kind = struct.unpack('>I4s', stream.read(8))
        if size == 1:
            size = struct.unpack('>Q', stream.read(8))[0]
        elif size == 0:
            size = source.stat().st_size - start
        top.append((start, size, kind))
        stream.seek(start + size)
    moov_start, moov_size, _ = next(a for a in top if a[2] == b'moov')
    mdat_start, mdat_size, _ = next(a for a in top if a[2] == b'mdat')
    stream.seek(moov_start)
    moov = bytearray(stream.read(moov_size))
    assert b'avc1' in moov and b'avcC' in moov
    ftyp = struct.pack('>I4s4sI', 32, b'ftyp', b'mp42', 0) + b'isommp42avc1mp41'
    delta = len(ftyp) + len(moov) - mdat_start
    adjusted = [0]

    def adjust(start=0, end=None):
        for pos, size, kind, header in atoms(moov, start, end):
            if kind in (b'moov', b'trak', b'mdia', b'minf', b'stbl'):
                adjust(pos + header, pos + size)
            elif kind in (b'stco', b'co64'):
                count = struct.unpack_from('>I', moov, pos + header + 4)[0]
                fmt, width = ('>I', 4) if kind == b'stco' else ('>Q', 8)
                for index in range(count):
                    offset = pos + header + 8 + index * width
                    original = struct.unpack_from(fmt, moov, offset)[0]
                    assert mdat_start <= original < mdat_start + mdat_size
                    struct.pack_into(fmt, moov, offset, original + delta)
                adjusted[0] += count

    adjust()
    assert adjusted[0] > 0
    with output.open('wb') as destination:
        destination.write(ftyp)
        destination.write(moov)
        stream.seek(mdat_start)
        remaining = mdat_size
        while remaining:
            chunk = stream.read(min(1024 * 1024, remaining))
            assert chunk
            destination.write(chunk)
            remaining -= len(chunk)
shutil.copy2(output, ROOT / 'website/interviews/college_student.mp4')
print(f'Created fast-start MP4; updated {adjusted[0]} media chunk offsets.')
