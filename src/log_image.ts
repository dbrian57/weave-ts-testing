import * as weave from 'weave';
import * as fs from 'fs';

async function main() {
    await weave.init();

    // Load and log an image using weaveImage
    const loadImage = weave.op(async function loadImage(path: string) {
        const data = fs.readFileSync(path);
        return weave.weaveImage({ data });
    });

    // Assuming you have a PNG image file
    await loadImage('src/sample_image.jpg');
}

main();