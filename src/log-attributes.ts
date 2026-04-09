import {init, op, withAttributes} from 'weave';

async function main() {
    // Set global attributes
    await init('dans-test-team/attribute-check', {
    globalAttributes: {
        env: 'production',
        app_version: '2.1.0'
    }
    });

    const process = op(async function process(data: string) {
    return data;
    });

    // This call has: env='production', app_version='2.1.0'
    await process('test1');

    // This call has: env='staging', app_version='2.1.0', experiment='A'
    await withAttributes(
    {env: 'staging', experiment: 'A'},
    async () => process('test2')
    );
}
main().catch(console.error);