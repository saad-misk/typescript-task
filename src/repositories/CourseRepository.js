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
exports.CourseRepository = void 0;
var BaseRepository_1 = require("./BaseRepository");
var courses = [
    { id: "c1", title: "TypeScript Basics", description: "Learn TS from scratch", instructorName: "me" },
    { id: "c2", title: "Advanced TS", description: "Deep dive into generics and more", instructorName: "me" },
];
var CourseRepository = /** @class */ (function (_super) {
    __extends(CourseRepository, _super);
    function CourseRepository() {
        return _super.call(this, courses) || this;
    }
    return CourseRepository;
}(BaseRepository_1.BaseRepository));
exports.CourseRepository = CourseRepository;
