"""Package only public website assets, including actual LFS video content."""
import argparse
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent.parent


def build(destination):
    source = ROOT / 'website'
    assets = [source / name for name in ('index.html', 'about.html', 'style.css', 'app.js', 'data.js', 'comments.js', 'masthead.js')]
    videos = [source / 'interviews' / name for name in (
        'college_student.mp4', 'Cognova_CEO.mp4', 'HR_director.mp4', 'Alice_Song.mp4'
    )]
    for folder in ('editorial', 'readers'):
        for pattern in ('*.webp', '*.jpg'):
            assets.extend(sorted((source / 'media' / folder).glob(pattern)))
    assets.extend(videos)
    for asset in assets:
        if not asset.is_file():
            raise ValueError(f'Missing website asset: {asset.relative_to(ROOT)}')
    for video in videos:
        with video.open('rb') as stream:
            header = stream.read(128)
        if header.startswith(b'version https://git-lfs.github.com/spec/'):
            raise ValueError(f'{video.name} is a Git LFS pointer. Run git lfs pull before building.')
        if header[4:8] != b'ftyp':
            raise ValueError(f'Expected an MP4 video with an ftyp header: {video.name}')
    destination.mkdir(parents=True, exist_ok=False)
    for asset in assets:
        target = destination / asset.relative_to(source)
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(asset, target)
    print(f'Prepared GitHub Pages website in {destination}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=ROOT / '_site')
    build(parser.parse_args().output)
