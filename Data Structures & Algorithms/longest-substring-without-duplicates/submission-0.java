class Solution {
    public int lengthOfLongestSubstring(String s) {
        int[] arr = new int[256];
        int left = 0;
        int maxLength = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            if (arr[ch] > left) {
                left = arr[ch];
            }
            arr[ch] = right + 1;
            maxLength = Math.max(maxLength, right - left + 1);
        }
        return maxLength;
    }
}
