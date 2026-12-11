// 


class TimeMap {
    private map: {
        [key: string]: { timestamp: number; value: string }[]
    };

    constructor() {
        this.map = {};
    }

    set(key: string, value: string, timestamp: number): void {
        if (!this.map[key]) {
            this.map[key] = [];
        }

        this.map[key].push({
            timestamp: timestamp,
            value: value
        });
    }

    get(key: string, timestamp: number): string {
        if (!this.map[key]) {
            return "";
        }

        const values = this.map[key];

        let left = 0;
        let right = values.length - 1;
        let result = "";

        while (left <= right) {
            let mid = Math.floor((left + right) / 2);

            if (values[mid].timestamp <= timestamp) {
                result = values[mid].value;
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return result;
    }
}
