const CHARSET =
    '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

export class Base62 {
    static encode(num: number): string {
        if (num === 0) {
            return CHARSET[0];
        }

        let result = '';

        while (num > 0) {
            result = CHARSET[num % 62] + result;
            num = Math.floor(num / 62);
        }

        return result;
    }

    static decode(str: string): number {
        let result = 0;

        for (let i = 0; i < str.length; i++) {
            result = result * 62 + CHARSET.indexOf(str[i]);
        }

        return result;
    }
}