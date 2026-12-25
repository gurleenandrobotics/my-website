import test from 'node:test';
import assert from 'node:assert/strict';
import { divider, servoPulse, response, finger, frame, tree } from '../src/scripts/models.mjs';
test('servo, divider and PID', () => {
    assert.deepEqual([0, 90, 180].map(servoPulse), [1000, 1500, 2000]);
    assert.deepEqual(divider(0), [10, 1.65]);
    assert.equal(divider(90)[1], 0.825);
    assert(response(0, 0, 0).every((n) => n === 0));
    assert(Math.abs(response(6, 2, 0.6).at(-1) - 1) < 0.05);
    assert(response(0, 6, 0).every(Number.isFinite));
});
test('wire order, framing and dual ACKs', () => {
    assert.equal(frame('spi', 65).join(''), '01000001');
    assert.equal(frame('uart', 65).join(''), '0100000101');
    assert.equal(frame('i2c', 90, 60).join(''), '011110000010110100');
});
test('tree counts, balanced lengths and finger geometry', () => {
    for (const n of [4, 8]) {
        const t = tree(n);
        assert.equal(new Set(t.leaves.map(String)).size, n * n);
        assert.equal(t.lines.length, n * n - 1);
    }
    for (const angles of [
        [0, 0, 0],
        [75, 95, 70],
        [20, 45, 30]
    ]) {
        const joints = finger(angles);
        for (const [i, len] of [65, 48, 36].entries()) {
            const [x, y] = joints[i],
                [nextX, nextY] = joints[i + 1];
            assert(Math.abs(Math.hypot(nextX - x, nextY - y) - len) < 1e-6);
        }
    }
});
