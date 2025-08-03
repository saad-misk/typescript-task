"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingRepository = void 0;
var BaseRepository_1 = require("./BaseRepository");
var bookings = [
    { id: "b1", userId: "u1", courseId: "c1", date: "2025-08-01" },
    { id: "b2", userId: "u2", courseId: "c2", date: "2025-08-02" },
];
var BookingRepository = /** @class */ (function (_super) {
    __extends(BookingRepository, _super);
    function BookingRepository() {
        return _super.call(this, bookings) || this;
    }
    return BookingRepository;
}(BaseRepository_1.BaseRepository));
exports.BookingRepository = BookingRepository;
