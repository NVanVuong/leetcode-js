/**
 * @param {number[]} nums
 * @return {number}
 */

import { runTests } from "../utils/test-runner.js";


var jump = function(nums) {
    let maxReach = nums[0];
    let currentMaxReach = 0;
    let jump = 0;

    for(let i = 0; i < nums.length - 1; i++) {
        if (i > maxReach) return 0;
        if(nums[i] + i > maxReach) {
            maxReach = nums[i] + i;
        }
        if(i === currentMaxReach) {
            jump++;
            currentMaxReach = maxReach;
        }
    }
    return jump;
};

const tests = [
  { input: [[2,3,1,1,4]], expected: 2 },
  { input: [[2,3,0,1,4]], expected: 2 },
  { input: [[0]], expected: 0 },
  { input: [[1,2]], expected: 1 },
  { input: [[1,1,1,1]], expected: 3 },
];

runTests(jump, tests);