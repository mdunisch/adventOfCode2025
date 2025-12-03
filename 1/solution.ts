export function solution(input: string[]): number {

    let starting = 50;
    let current = starting;
    let zeroIsCurrent = 0;

    for (const line of input) {
        const direction = line[0];
        const steps = parseInt(line.slice(1), 10);
        if (direction === 'L') {
            current = (current - steps + 100) % 100;
        } else if (direction === 'R') {
            current = (current + steps) % 100;
        }
        if (current === 0) zeroIsCurrent++;
    }
    return zeroIsCurrent;
}