var NumArray = function(nums) {
    for (let i = 1; i < nums.length; i++){
        nums[i] += nums[i - 1];
    }
    psum = nums;
};

NumArray.prototype.sumRange = function(left, right) {
    if (left == 0){
        return psum[right];
    }
    return psum[right] - psum[left - 1];
};