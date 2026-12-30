"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vector {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
    add(v) {
        this.x += v.x;
        this.y += v.y;
        return this;
    }
    clone() {
        return new Vector(this.x, this.y);
    }
    static add(v1, v2) {
        return v1.clone().add(v2);
    }
    static Zero() {
        return new Vector(0, 0);
    }
}
exports.default = Vector;
