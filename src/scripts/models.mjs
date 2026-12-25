export const servoPulse = (angle) => 1000 + (angle * 1000) / 180;
export function divider(bend) {
    const resistance = 10 + (20 * bend) / 90;
    return [resistance, (3.3 * 10) / (10 + resistance)];
}
export function response(kp, ki, kd) {
    // Unit step on y'' + 2 y' + y = u, derivative on measurement.
    const dt = 0.01,
        points = [0];
    let y = 0,
        v = 0,
        sum = 0;
    for (let i = 0; i < 800; i++) {
        const error = 1 - y;
        sum += error * dt;
        const u = kp * error + ki * sum - kd * v;
        v += (u - 2 * v - y) * dt;
        y += v * dt;
        points.push(y);
    }
    return points;
}
const bits = (n) => n.toString(2).padStart(8, '0').split('').map(Number);
export function frame(protocol, value, address = 60) {
    const byte = bits(value);
    if (protocol === 'uart') return [0, ...byte.reverse(), 1];
    if (protocol === 'i2c') return [...bits(address * 2), 0, ...byte, 0];
    return byte;
}
export function finger(angles) {
    const joints = [[40, 132]];
    let theta = -1.35;
    for (const [i, length] of [65, 48, 36].entries()) {
        theta += (angles[i] * Math.PI) / 180;
        const [x, y] = joints[i];
        joints.push([x + length * Math.cos(theta), y + length * Math.sin(theta)]);
    }
    return joints;
}
export function tree(n) {
    const lines = [],
        leaves = [];
    function branch(x, y, size, k) {
        if (k === 1) {
            leaves.push([x, y]);
            return;
        }
        const d = size / 4;
        lines.push([x - d, y, x + d, y]);
        for (const a of [-d, d]) {
            lines.push([x + a, y - d, x + a, y + d]);
            for (const b of [-d, d]) branch(x + a, y + b, size / 2, k / 2);
        }
    }
    branch(110, 110, 200, n);
    return { lines, leaves };
}
