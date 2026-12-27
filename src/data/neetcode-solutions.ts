export interface ApproachStep {
  label: string;
  text: string;
}

export interface NeetCodeSolution {
  id: number; // matches NeetCodeProblem.id
  date: string; // ISO "YYYY-MM-DD"
  lcNumber: number;
  tc: string; // time complexity, e.g. "O(n)"
  summary: string;
  approach: ApproachStep[];
  insight: string;
  language: "python";
  code: string;
  alternative?: { label: string; text: string; code?: string; footer?: string };
  learned?: string | string[];
  gotchas: string[];
}

export const neetcodeSolutions: Record<number, NeetCodeSolution> = {
  1: {
    id: 1,
    date: "2026-11-19",
    lcNumber: 217,
    tc: "O(n)",
    summary:
      "Given an integer array `nums`, return `True` if any value appears at least twice, and `False` if every element is distinct.",
    approach: [
      {
        label: "Brute-force idea",
        text: "Compare every pair of elements using two nested loops checking `nums[i] == nums[j]` for all i < j. That's O(n^2) time, O(1) space. Way too slow for large inputs.",
      },
      {
        label: "Key observation",
        text: "If the array were sorted, duplicates would sit right next to each other, so one pass comparing adjacent elements would do it. That's O(n log n) for the sort plus O(n) for the scan, so O(n log n) overall. Better, but we're still paying for the sort. Since traversing all n elements at least once is unavoidable, the question becomes: can we check \"have I seen this number before?\" in O(1) per element? A set does exactly that. Both lookup and insertion are O(1) average.",
      },
      {
        label: "Chosen strategy",
        text: "Walk through the array once. At each element, check if it's already in a set. If yes, we found a duplicate, return `True` immediately. If no, add it to the set and move on. If we finish the loop without hitting a duplicate, return `False`.",
      },
      {
        label: "Complexity",
        text: "Time O(n), single pass with O(1) set operations per element. Space O(n), in the worst case (all unique) the set holds every element.",
      },
    ],
    insight:
      "When you need fast \"seen before?\" checks during a single traversal, a `set` turns an O(n^2) or O(n log n) problem into O(n).",
    language: "python",
    code: `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        no_duplicates = set()
        for num in nums:
            if num in no_duplicates:
                return True
            no_duplicates.add(num)

        return False`,
    learned:
      "Python's `set` is a hash table under the hood, which is why membership checks are O(1) on average. It's the go-to when the core question is \"have I seen this before?\" during iteration. The pattern of \"iterate, check set, add to set\" comes up constantly in array and string problems.",
    gotchas: [
      "Empty array or single element: no duplicates possible, loop never triggers, returns `False` correctly.",
      "The early return on first duplicate means best case is O(1) if the first two elements match. We don't always pay for the full traversal.",
    ],
  },
  2: {
    id: 2,
    date: "2026-11-19",
    lcNumber: 242,
    tc: "O(n)",
    summary: "Given two strings `s` and `t`, return `True` if `t` is an anagram of `s`.",
    approach: [
      {
        label: "First thought",
        text: "Sort both strings and compare. If they match, it's an anagram. Works, but that's O(n log n).",
      },
      {
        label: "The bottleneck",
        text: "Sorting is overkill. We don't need order, we need to know if both strings use the exact same characters the exact same number of times.",
      },
      {
        label: "Think of it as a tally sheet",
        text: "Walk through `s` and add one tally for each letter. Then walk through `t` and remove one tally for each letter. If the two are truly anagrams, every tally you added gets removed again, so every counter ends back at zero. Any leftover, positive or negative, means the letters didn't line up. Since there are only 26 lowercase letters, a 26-slot list is all we need. We map a letter to its slot with `ord(char) - ord('a')` ('a' → 0, 'b' → 1, and so on).",
      },
      {
        label: "Why not a set?",
        text: "A set only tracks presence, not count. `\"aab\"` and `\"abb\"` have the same set but aren't anagrams.",
      },
      {
        label: "Complexity",
        text: "O(n) time, O(1) space (fixed 26-slot list).",
      },
    ],
    insight:
      "Only 26 lowercase letters are possible, so a fixed list of counters replaces sorting: increment for `s`, decrement for `t`, and anagrams land back at all zeros.",
    language: "python",
    code: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False

        occurrences = [0] * 26

        for char in s:
            occurrences[ord(char) - ord('a')] += 1

        for char in t:
            occurrences[ord(char) - ord('a')] -= 1

        for count in occurrences:
            if count:
                return False

        return True`,
    gotchas: ["`int(\"a\")` doesn't work like Java's implicit char cast. Use `ord()` to get the ASCII value."],
  },
  3: {
    id: 3,
    date: "2026-11-20",
    lcNumber: 1,
    tc: "O(n)",
    summary:
      "Given an array of integers and a target, return the indices of the two numbers that add up to the target. Exactly one solution exists.",
    approach: [
      {
        label: "First thought",
        text: "For each number, scan the rest of the array for `target - num`. That's O(n²), a nested loop checking every pair.",
      },
      {
        label: "The bottleneck",
        text: "The inner scan. For every element, we're asking \"does `target - num` exist?\" That's a lookup problem.",
      },
      {
        label: "Build a dict as you go",
        text: "For each number, check if its complement (`target - num`) is already in the dict. If yes, return both indices. If no, store `{num: index}` and move on. One pass, done.",
      },
      {
        label: "Why one pass works",
        text: "By the time you reach the second number of the pair, the first is already stored. You never use the same element twice because you check before storing.",
      },
      {
        label: "Complexity",
        text: "O(n) time, O(n) space.",
      },
    ],
    insight:
      "Turn \"does `target - num` exist?\" into a dict lookup: store each number with its index as you go, and the pair shows up in a single pass.",
    language: "python",
    code: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        pair_sum = dict()
        for i, num in enumerate(nums):
            if target - num in pair_sum:
                return [pair_sum[target - num], i]
            pair_sum[num] = i`,
    learned:
      "`enumerate(nums)` gives you both index and value, no need for `range(len(nums))` and manual indexing.",
    gotchas: [
      "Check before you store. If you put `num` in the dict first, a number that's exactly half the target matches itself: `nums = [3, 2, 4]`, `target = 6` would return `[0, 0]`.",
      "Don't sort. Sorting plus two pointers loses the original indices, and the problem asks for indices, not values.",
    ],
  },
  4: {
    id: 4,
    date: "2026-11-20",
    lcNumber: 49,
    tc: "O(n · k)",
    summary:
      "Given an array of strings `strs`, group the anagrams together. Return them as a list of lists, in any order.",
    approach: [
      {
        label: "First thought",
        text: "Anagrams are the same word when sorted. So sort each word and use it as a dict key: all words sharing that key are anagrams. Group them together.",
      },
      {
        label: "Pushing further",
        text: "Sorting each word costs O(k log k). But we already know from Valid Anagram that comparing character counts works. A 26-slot count array for each word is O(k). Convert it to a tuple (lists can't be dict keys, they're mutable) and use that as the key instead. Saves the log k factor.",
      },
      {
        label: "Complexity",
        text: "O(n · k) time, O(n · k) space, where n is the number of strings and k is the max string length.",
      },
    ],
    insight:
      "We don't need the actual sorted string, just a fingerprint that's identical for all anagrams. A tuple of character counts is that fingerprint.",
    language: "python",
    code: `# from collections import defaultdict

class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        grouped = defaultdict(list)

        for word in strs:
            char_count = [0] * 26
            for letter in word:
                char_count[ord(letter) - ord('a')] += 1
            grouped[tuple(char_count)].append(word)

        return list(grouped.values())`,
    learned: [
      "`defaultdict(list)` auto-creates an empty list for new keys, no if/else needed.",
      "Strings are iterable: `for letter in word` works directly, no need for `list(word)`.",
    ],
    gotchas: [
      "Lists are mutable, so they can't be dict keys (`TypeError: unhashable type: 'list'`). Tuples are immutable, so they can. That's why the count goes through `tuple()`.",
      "Lists use `.append()`, not `.add()`. Sets use `.add()`.",
      "An empty string still gets a key: its count is all zeros, so `[\"\"]` returns `[[\"\"]]`.",
    ],
  },
  5: {
    id: 5,
    date: "2026-11-20",
    lcNumber: 347,
    tc: "O(n)",
    summary: "Given an integer array `nums` and an integer `k`, return the `k` most frequent elements.",
    approach: [
      {
        label: "First thought",
        text: "Count frequencies with a dict, sort by frequency descending, take the first `k`. But sorting is O(n log n), and the follow-up asks us to beat that.",
      },
      {
        label: "The bottleneck",
        text: "Sorting. We need the top k by frequency without sorting.",
      },
      {
        label: "Bucket sort by frequency",
        text: "The maximum frequency any element can have is `n` (the array length). That's a bounded range, which means we can use bucket sort. Create a list of length `n + 1` where each index represents a frequency. Drop each number into the bucket matching its count. Then walk from the end (highest frequency) and collect until we have `k` elements.",
      },
      {
        label: "Complexity",
        text: "O(n) time, O(n) space.",
      },
    ],
    insight:
      "Frequencies can't exceed n, so use them as indices: bucket each number by its count, then walk from the highest bucket down until you have k.",
    language: "python",
    code: `from collections import Counter

class Solution:
    def topKFrequent(self, nums: list[int], k: int) -> list[int]:
        nums_count = Counter(nums)

        bucket_sort = [[] for _ in range(len(nums) + 1)]

        for num, count in nums_count.items():
            bucket_sort[count].append(num)

        k_freq_ele = []

        for key_list in bucket_sort[::-1]:
            if len(key_list):
                for key in key_list:
                    k_freq_ele.append(key)
                    k -= 1
                    if not k:
                        return k_freq_ele`,
    learned: [
      "`Counter(nums)` is a dict subclass that counts elements in one line, and returns 0 for missing keys instead of crashing.",
      "`not k` is Python's equivalent of `!k`.",
    ],
    gotchas: [
      "`[[] for _ in range(n)]` creates `n` independent lists. `[[]] * n` creates `n` pointers to the same list, so appending to one bucket appends to all of them.",
      "`.append()` is for lists, `.add()` is for sets. Mixing them up is a common early mistake.",
    ],
  },
  7: {
    id: 7,
    date: "2026-11-20",
    lcNumber: 238,
    tc: "O(n)",
    summary:
      "Given an integer array `nums`, return an array where each element is the product of all the other elements. No division allowed, and it must run in O(n) time.",
    approach: [
      {
        label: "First thought",
        text: "Every idea I had involved division: total product divided by each element. But the constraint explicitly bans division. That leaves prefix and suffix products.",
      },
      {
        label: "Picture standing on element i",
        text: "Everything to your left, multiplied together, is one number. Everything to your right, multiplied together, is another. Multiply those two and you have the product of the whole array except the element you're standing on. No division needed, you just never include yourself.",
      },
      {
        label: "Using the output array",
        text: "The output array doesn't count as extra space. So build the suffix products into the output array first, then walk left to right with a single running prefix variable, multiplying it into each position.",
      },
      {
        label: "Key detail",
        text: "When building the suffix, store `prod` at index `i` before multiplying, because we want the product of everything to the right, excluding the current element. Starting `prod` at 1 handles the last element naturally (nothing to its right).",
      },
      {
        label: "Complexity",
        text: "O(n) time, O(1) extra space (output array not counted).",
      },
    ],
    insight:
      "For any index i, the answer is the product of everything to its left times the product of everything to its right. Two independent halves, no division needed.",
    language: "python",
    code: `class Solution:
    def productExceptSelf(self, nums: list[int]) -> list[int]:
        suffix_prods = [1] * len(nums)
        prod = 1

        for i in range(len(nums) - 1, -1, -1):
            suffix_prods[i] = prod
            prod *= nums[i]

        prod = 1

        for ind in range(len(nums)):
            suffix_prods[ind] *= prod
            prod *= nums[ind]

        return suffix_prods`,
    learned: [
      "`range(len(nums) - 1, -1, -1)` walks the indices backwards without copying the list.",
      "Storing before multiplying vs after multiplying changes whether the current element is included. That matters a lot for prefix/suffix problems.",
    ],
    gotchas: [],
  },
  8: {
    id: 8,
    date: "2026-11-21",
    lcNumber: 36,
    tc: "O(1)",
    summary:
      "You're handed a Sudoku board, partly filled. You're not solving it, you're just the referee. Your only job: check that nobody has broken the rules so far. No repeated digit in any row, any column, or any 3×3 box.",
    approach: [
      {
        label: "Where most people start (and get stuck)",
        text: "The obvious instinct is \"let me check all the rows, then go back and check all the columns, then go back again for the boxes.\" That works, but you're walking the whole board three times. The moment you feel yourself scanning the same grid again and again, that's your signal there's a smarter way.",
      },
      {
        label: "The shift in thinking",
        text: "Every cell belongs to exactly one row, one column, and one box at the same time. So why not check all three the moment you land on a cell? Visit each cell once, and ask three questions right there: \"Have I seen this digit in this row before? This column? This box?\" If any answer is yes, the board's already broken, stop. If all three are no, remember this digit for its row, column, and box, then move on.",
      },
      {
        label: "What you need to remember things",
        text: "For each of the 9 rows you need a memory of \"digits seen so far.\" Same for the 9 columns, and the 9 boxes. A set is perfect for this: it's built to answer \"have I seen this already?\" instantly.",
      },
      {
        label: "The one genuinely tricky bit",
        text: "Rows and columns are easy: the cell at `(row, col)` obviously belongs to row `row` and column `col`. But which box? The boxes are numbered 0 to 8, left to right, top to bottom. The pattern that cracks it: divide the row and column by 3. `row // 3` tells you which band of boxes you're in (top, middle, bottom), and `col // 3` tells you which column of boxes. Stitch them together with `(row // 3) * 3 + (col // 3)` and you get the box number. Don't just memorize this: sketch the 9 boxes on paper and plug in a few cells until it clicks. That \"aha\" is worth more than the formula.",
      },
      {
        label: "Complexity",
        text: "The board is always 9×9, so this is effectively constant time and space.",
      },
    ],
    insight:
      "Every cell belongs to exactly one row, one column and one box, so check all three the moment you land on it: one pass, three sets of memory.",
    language: "python",
    code: `class Solution:
    def isValidSudoku(self, board: list[list[str]]) -> bool:
        rows_set = [set() for _ in range(9)]
        cols_set = [set() for _ in range(9)]
        sqrs_set = [set() for _ in range(9)]

        for row in range(len(board)):
            for col in range(len(board)):
                if board[row][col] == ".":
                    continue

                if board[row][col] in rows_set[row]:
                    return False
                rows_set[row].add(board[row][col])

                if board[row][col] in sqrs_set[(row // 3) * 3 + (col // 3)]:
                    return False
                sqrs_set[(row // 3) * 3 + (col // 3)].add(board[row][col])

                if board[row][col] in cols_set[col]:
                    return False
                cols_set[col].add(board[row][col])

        return True`,
    learned: ["`//` is integer division, the quiet hero behind the box-index formula."],
    gotchas: [
      "`set()` makes an empty set. Watch out: `{}` makes an empty dict, not a set.",
      "Sets use `.add()`, lists use `.append()`, but checking membership with `in` works the same for both.",
    ],
  },
  9: {
    id: 9,
    date: "2026-11-21",
    lcNumber: 128,
    tc: "O(n)",
    summary:
      "Given an unsorted array, return the length of the longest run of consecutive integers. Must run in O(n) time.",
    approach: [
      {
        label: "First thought",
        text: "Sort the array and scan for runs. But sorting is O(n log n), and the problem explicitly demands O(n). So sorting is off the table.",
      },
      {
        label: "Put everything in a set",
        text: "We need instant \"does this number exist?\" lookups. A set gives that in O(1). Convert the whole array to a set first, which also drops duplicates for free.",
      },
      {
        label: "The naive trap",
        text: "Now walk through and for each number keep checking `num + 1`, `num + 2`, and so on, counting the run. This works, but it's wasteful. If the array has `12, 13, 14, 15`, you'd count the full run starting from 13, then count almost the same run again starting from 12. For a long chain you re-walk the same numbers over and over, which can blow up toward O(n²).",
      },
      {
        label: "The fix that makes it O(n)",
        text: "Only start counting from the beginning of a sequence. How do you know a number is the beginning? If `num - 1` is not in the set, nothing comes before it, so it's a starting point. If `num - 1` is in the set, skip this number entirely, because its run will be counted when we reach the real start. This way each sequence is counted exactly once, and every number is touched at most twice overall.",
      },
    ],
    insight:
      "The whole game is \"only count from the start of a run.\" Checking `num - 1` is how you spot a start, and it's what turns a potential O(n²) into a clean O(n).",
    language: "python",
    code: `class Solution:
    def longestConsecutive(self, nums: list[int]) -> int:
        nums_set = set(nums)
        max_conseq = 0

        for num in nums_set:
            if num - 1 in nums_set:
                continue

            temp = num
            conseq = 0

            while temp in nums_set:
                temp += 1
                conseq += 1

            max_conseq = max(max_conseq, conseq)

        return max_conseq`,
    learned: [
      "`set(nums)` converts a whole list to a set in one line and drops duplicates for free.",
      "Iterate the set, not the list. Looping over `nums` re-processes every duplicate, and for an array full of repeats that pushes the work toward O(n²) and times out. Looping over `nums_set` visits each distinct value exactly once. Since the algorithm treats each number independently (it only queries the set by value, never by position), the set's lack of ordering doesn't matter at all.",
      "O(n) doesn't mean \"touch each element once.\" Here each number can be visited twice (once in the outer loop, once while walking a run), and that's still O(n) overall.",
    ],
    gotchas: [
      "The \"only start from a sequence head\" check is doing all the heavy lifting. Without it, the inner `while` loop re-counts overlapping runs and the solution silently degrades to O(n²).",
      "Iterating over the raw list instead of the set passes small cases but hits Time Limit Exceeded on inputs with heavy duplication. The set collapses those repeats.",
      "Empty array: the loop never runs, `max_conseq` stays 0, which is the correct answer.",
    ],
  },
  10: {
    id: 10,
    date: "2026-11-24",
    lcNumber: 125,
    tc: "O(n)",
    summary:
      "A phrase is a palindrome if, after lowercasing everything and stripping out all non-alphanumeric characters, it reads the same forwards and backwards. Return `True` if `s` is a palindrome, `False` otherwise.",
    approach: [
      {
        label: "The obvious first move",
        text: "Clean the string: lowercase it, drop everything that isn't a letter or digit, then check if the cleaned string equals its own reverse. That works, but it builds a whole new string just to throw it away after one comparison.",
      },
      {
        label: "Ask: do we even need the new string?",
        text: "The cleaning was only ever a means to an end: comparing the two ends. So skip the middleman. Keep two pointers, one at the front and one at the back of the original string, and compare as you walk them inward.",
      },
      {
        label: "Handling the junk characters",
        text: "The catch is that the original string still has spaces, commas, colons. So before each comparison, nudge each pointer past any non-alphanumeric character. The front pointer moves right, the back pointer moves left, until both land on real characters. Then compare them (lowercased). If they ever disagree, it's not a palindrome, return `False` immediately. Otherwise step both inward and repeat until they meet.",
      },
      {
        label: "The complexity surprise",
        text: "The nested `while` loops look like they might be O(n²), but they're not. Each pointer only ever moves inward. Across the entire run, they collectively cover the string just once. So it's O(n) time, with the early exit making it even faster on non-palindromes.",
      },
      {
        label: "Complexity",
        text: "O(n) time, O(1) space. No cleaned-up copy of the string is ever built.",
      },
    ],
    insight:
      "Cleaning the string was never the goal, comparing the ends was. Two pointers on the raw string do the same job with no extra memory.",
    language: "python",
    code: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        ind_start, ind_end = 0, len(s) - 1

        while ind_start < ind_end:
            while ind_start < ind_end and not s[ind_start].isalnum():
                ind_start += 1
            while ind_start < ind_end and not s[ind_end].isalnum():
                ind_end -= 1

            if s[ind_start].lower() != s[ind_end].lower():
                return False

            ind_start += 1
            ind_end -= 1

        return True`,
    learned: [
      "`.isalnum()` checks if a character is a letter or digit, exactly the \"keep this one\" test the problem describes, no manual ASCII range needed.",
      "`.lower()` handles the case-insensitive comparison in one call.",
      "Nested `while` loops aren't automatically O(n²). When the inner loops only ever advance pointers that never reset, the total movement is bounded by the string length, so it's O(n) in disguise.",
    ],
    gotchas: [
      "The `ind_start < ind_end` guard inside both inner loops matters. Without it, a string of all-junk characters (or pointers crossing mid-skip) could run a pointer off the end and compare out of bounds.",
      "An empty or all-non-alphanumeric string (like `\" \"`) is correctly a palindrome: the pointers skip everything, never find a mismatch, and the outer loop exits returning `True`.",
    ],
  },
  15: {
    id: 15,
    date: "2026-11-24",
    lcNumber: 121,
    tc: "O(n)",
    summary:
      "You're given an array where `prices[i]` is the stock price on day `i`. Buy on one day, sell on a later day, and return the maximum profit. If no profit is possible, return 0.",
    approach: [
      {
        label: "The core rule",
        text: "You can only sell after you buy. So for any day you're considering as the buy day, the profit depends on the highest price that comes after it. Buy low, sell high, but \"high\" must be to the right.",
      },
      {
        label: "First idea",
        text: "For each day, look at every later day and find the best sell price. That's a nested loop, O(n²). Too slow.",
      },
      {
        label: "Walk backward, remember the best sell price",
        text: "Here's the shift. If you move through the days from right to left, you can carry a single value: the highest price seen so far to the right. Standing on any day, that value is the best price you could sell at in the future. Profit for buying today is simply `max_right - price_today`. Track the best such profit as you go.",
      },
      {
        label: "Why one variable is enough",
        text: "You might reach for an array holding \"max price to the right of every index.\" But you only ever need the single best price to the right at the current step, not the whole history. A running variable replaces the entire array, dropping space from O(n) to O(1).",
      },
      {
        label: "Alternative framing (forward, min-so-far)",
        text: "The more conventional version sweeps left to right, tracking the cheapest price seen so far and measuring profit as \"today's price minus cheapest buy so far.\" Same O(n) time, O(1) space, just the mirror image of this backward approach. Both are optimal; worth knowing the forward one too, as it's what most interviewers expect.",
      },
    ],
    insight:
      "The trick is realizing you don't need to store a max-to-the-right for every position. One variable, updated as you sweep backward, carries everything the next step needs.",
    language: "python",
    code: `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        max_profit, max_right = 0, 0

        for index in range(len(prices) - 1, -1, -1):
            max_profit = max(max_profit, max_right - prices[index])
            max_right = max(max_right, prices[index])

        return max_profit`,
    learned: [
      "When you want to walk an array in reverse by index, use `range(len(prices) - 1, -1, -1)`, not `enumerate` on a reversed slice. `enumerate` always counts `0, 1, 2...` forward regardless of what you feed it, so its index won't match the original positions. Reversing a slice reverses the values, never the index.",
      "Order of the two lines inside the loop matters: check profit before updating `max_right`. On the current day, `max_right` should still mean \"best price strictly to the right,\" so you compute profit first, then fold today's price into `max_right` for the days further left.",
      "A whole auxiliary array often collapses into a single running variable once you notice you only ever read one entry of it at a time. (Same lesson as the prefix/suffix problems, in reverse.)",
    ],
    gotchas: [
      "Since `max_right` and `max_profit` both start at 0, a strictly decreasing array (no profit possible) correctly returns 0 without any special case.",
      "A single-element array needs no guard: the loop runs once, no future price exists, profit stays 0.",
    ],
  },
  17: {
    id: 17,
    date: "2026-12-12",
    lcNumber: 424,
    tc: "O(n)",
    summary:
      "Given a string `s` and an integer `k`, you may replace at most `k` characters with any uppercase letter. Return the length of the longest substring that can become all the same character after those replacements.",
    approach: [
      {
        label: "Reframe the question around a window",
        text: "For any substring (window), ask: how many characters would I need to replace to make it all one letter? You'd keep the most frequent letter and replace everything else. So the replacements needed = `window length − count of the most frequent letter`. The window is valid if that number is `≤ k`.",
      },
      {
        label: "Slide a window, expanding greedily",
        text: "Walk a right pointer across the string, adding each character to a running frequency count. Track `max_freq`, the highest count of any single letter in the window. After each step, check validity: if `window length − max_freq > k`, you'd need more than `k` replacements, so the window is too big: slide the left pointer forward by one.",
      },
      {
        label: "The subtle, crucial trick: never shrink max_freq",
        text: "When you slide left, you decrement that character's count, but you deliberately don't lower `max_freq`. It can become \"stale\" (larger than any count actually in the current window), which looks wrong but is intentional. Because the window never shrinks (it only grows or slides at constant size), you never accept a window smaller than the best one found. A stale `max_freq` only ever makes the condition easier to violate, which slides the window along without shrinking it. Since we only want the maximum window ever reached, any answer hiding in a smaller window can't beat what we already have, so recomputing `max_freq` on every shrink would be wasted work.",
      },
      {
        label: "The answer is the final window size",
        text: "Because the window never shrinks, by the end the span `[left, right]` is the largest valid window. Its size is `len(s) − left`, so you don't even need a separate \"max so far\" variable: the final window size is the answer.",
      },
      {
        label: "Complexity",
        text: "O(n) time: a single pass, each pointer moves forward at most n times. O(1) space: the count dict holds at most 26 uppercase letters.",
      },
    ],
    insight:
      "The core idea: a window is valid when the non-majority characters in it number at most `k`, and sliding a never-shrinking window while letting `max_freq` stay monotonic gives the longest such window in one pass.",
    language: "python",
    code: `class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        count = {}
        left = 0
        max_freq = 0

        for right in range(len(s)):
            count[s[right]] = count.get(s[right], 0) + 1
            max_freq = max(max_freq, count[s[right]])

            if (right - left + 1) - max_freq > k:
                count[s[left]] -= 1
                left += 1

        return len(s) - left`,
    learned: [
      "The validity test for a window is `window length − max_freq ≤ k`: `window length − max_freq` is exactly how many characters aren't the majority letter, i.e. how many you'd have to replace. If that exceeds `k`, the window can't be made uniform.",
      "`max_freq` is intentionally never decreased when the window shrinks. Since the window only grows or slides at constant size, a stale `max_freq` can't produce a wrong answer: it only avoids re-scanning counts on every shrink. Trusting this is the hard conceptual leap of the problem.",
      "Because the window never shrinks, `len(s) − left` at the end equals the maximum window size: no separate max-tracking variable needed.",
      "`count.get(s[right], 0) + 1` is the clean \"increment, defaulting missing keys to 0\" idiom for a plain dict.",
    ],
    gotchas: [
      "The check uses a single `if`, not a `while`: you slide left by at most one per step, which keeps the window from ever shrinking. A `while` would shrink it fully and break the `len(s) − left` shortcut.",
      "Don't be tempted to \"fix\" the stale `max_freq` by recomputing it on each shrink: it's correct as-is and recomputing only adds cost.",
    ],
  },
  18: {
    id: 18,
    date: "2026-12-13",
    lcNumber: 567,
    tc: "O(n)",
    summary:
      "Given `s1` and `s2`, return `True` if some permutation of `s1` appears as a contiguous substring of `s2`.",
    approach: [
      {
        label: "What \"a permutation as a substring\" really means",
        text: "A permutation of `s1` is any rearrangement: same letters, same counts, any order. So the question becomes: is there a window in `s2`, exactly `len(s1)` long, whose letter counts match `s1`'s letter counts? Order inside the window doesn't matter at all, only the counts.",
      },
      {
        label: "Fixed-size sliding window",
        text: "Since any valid match must be exactly `len(s1)` characters, you slide a window of that fixed length across `s2`. Keep a running frequency count of the letters inside the current window, and compare it against `s1`'s frequency count. If they ever match, you've found a permutation.",
      },
      {
        label: "Counting with a 26-slot array",
        text: "Both `need` (s1's counts) and `window` (the current window's counts) are arrays of length 26, one slot per lowercase letter, indexed by `ord(ch) - ord('a')`. First, fill `need` from `s1`. Then slide.",
      },
      {
        label: "Maintaining the window in O(1) per step",
        text: "Each step, add the incoming character on the right (`window[...] += 1`). Once the window has grown past `len(s1)` characters (i.e. `i >= len(s1)`), drop the character that falls off the left. That leaving character is always at index `i - len(s1)`, so no separate left pointer is needed. The window stays exactly `len(s1)` wide.",
      },
      {
        label: "The check is one line",
        text: "`if window == need`: Python compares the two 26-element lists element by element. A permutation is precisely \"same counts,\" so that equality is the permutation test.",
      },
      {
        label: "Complexity",
        text: "O(n) time for a fixed 26-letter alphabet: one pass over `s2`, with each `window == need` comparing a constant 26 slots. Space O(1): two fixed 26-element arrays.",
      },
      {
        label: "Optimization note",
        text: "The `window == need` comparison re-scans 26 slots each step. You can instead track a `matches` counter (how many of the 26 buckets currently agree) and update it incrementally as counts change, giving true O(n) independent of alphabet size. For 26 lowercase letters the difference is a constant factor that doesn't matter, but for a large alphabet (Unicode) the counter version is the one to reach for.",
      },
    ],
    insight:
      "The core idea: a permutation match is a fixed-length window whose letter counts equal `s1`'s. So slide a constant-width window, update counts in O(1) each step, and compare the two count arrays.",
    language: "python",
    code: `class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        if len(s1) > len(s2):
            return False

        need = [0] * 26
        window = [0] * 26

        for ch in s1:
            need[ord(ch) - ord('a')] += 1

        for i in range(len(s2)):
            window[ord(s2[i]) - ord('a')] += 1

            if i >= len(s1):
                window[ord(s2[i - len(s1)]) - ord('a')] -= 1

            if window == need:
                return True

        return False`,
    learned: [
      "An anagram/permutation check reduces to comparing letter-frequency arrays: order is irrelevant, only counts matter. `window == need` compares two lists element-by-element in one line, which is the permutation test.",
      "For a fixed-size sliding window, you don't need a separate `left` pointer: the character leaving on the left is always at `i - len(s1)`. One index expression replaces all the pointer bookkeeping.",
      "Guard `len(s1) > len(s2)` up front: if `s1` is longer than `s2`, no window could ever fit it, so return early.",
    ],
    gotchas: [
      "The left-removal only kicks in once `i >= len(s1)`: before that, the window is still growing to full size and nothing should leave yet.",
      "Both arrays must be length 26 and indexed the same way (`ord(ch) - ord('a')`), or the comparison is meaningless.",
    ],
  },
  21: {
    id: 21,
    date: "2026-11-25",
    lcNumber: 20,
    tc: "O(n)",
    summary:
      "Given a string of just `()`, `{}`, and `[]`, decide if it's valid. Every open bracket must close with the same type, in the correct order, and every close must have a matching open before it.",
    approach: [
      {
        label: "Why plain logic doesn't cut it",
        text: "Your eye reads the whole string at once and the nesting \"looks\" obviously right or wrong. But a program can't take it in as a whole, it reads one character at a time. So the question becomes: what does the computer need to remember as it walks left to right?",
      },
      {
        label: "The key realization",
        text: "The moment you hit a closing bracket, the only thing that matters is the most recent unclosed opening bracket. If that one matches, the pair is settled: you can forget it entirely and move on. If it doesn't match, the string is invalid. So at any point you're carrying a pile of \"open brackets I haven't closed yet,\" and you always care about the one on top.",
      },
      {
        label: "That's a stack",
        text: "A structure where you only ever add to the top and remove from the top (last in, first out) is exactly a stack. Push every opening bracket. On every closing bracket, pop the top and check it's the correct partner. A small dict maps each closing bracket to the opening one it expects.",
      },
      {
        label: "The two failure modes",
        text: "A closing bracket with an empty stack means there's nothing to match it: invalid. A popped bracket that isn't the right partner (like `)` landing on top of `{`): invalid. And after the whole walk, any brackets still left in the stack are unclosed opens: also invalid. Only a completely empty stack at the end means every pair resolved.",
      },
      {
        label: "Complexity",
        text: "O(n) time, O(n) space (worst case, all opening brackets pile onto the stack).",
      },
    ],
    insight:
      "The whole insight is \"I only ever need the latest unmatched open bracket,\" and that only the top matters is what makes a stack the natural fit.",
    language: "python",
    code: `from collections import deque

class Solution:
    def isValid(self, s: str) -> bool:
        stack = deque()
        close_to_open = {')': '(', '}': '{', ']': '['}

        for brace in s:
            if brace in close_to_open:
                if not stack or stack.pop() != close_to_open[brace]:
                    return False
            else:
                stack.append(brace)

        return not stack`,
    learned: [
      "Mapping closing brackets to their opening partner in a dict (`close_to_open`) turns \"is this the right pair?\" into a clean one-line lookup, no chain of if/elif.",
      "`not stack` is the Pythonic empty-check: it's `True` when the stack is empty. So `return not stack` says \"valid only if nothing is left unmatched.\"",
      "Checking `not stack` before `stack.pop()` matters: popping an empty stack throws. Python's `or` short-circuits, so if `not stack` is true, the pop never runs. The guard and the pop sit in the right order.",
      "A `list` works as a stack too (`.append()` / `.pop()`), and both are O(1) at the top. `deque` just makes the intent explicit, and it's also O(1) at the front, which a list isn't.",
    ],
    gotchas: [
      "Forgetting the final `return not stack` and returning `True` instead silently passes strings like `\"(((\"`. The loop finishes without complaint, but the unclosed opens should make it invalid.",
      "A string starting with a closing bracket (like `\")(\"`) must fail on the empty-stack check, not crash. That's exactly what the `not stack` guard handles.",
    ],
  },
  22: {
    id: 22,
    date: "2026-11-25",
    lcNumber: 155,
    tc: "O(1)",
    summary:
      "Design a stack supporting `push`, `pop`, `top`, and `getMin`, where `getMin` returns the smallest element currently in the stack, all in O(1) time.",
    approach: [
      {
        label: "The easy part",
        text: "`push`, `pop`, and `top` are just a normal stack: append to the end, pop from the end, peek the last element. All O(1) already.",
      },
      {
        label: "The catch is getMin",
        text: "The naive way to find the minimum is to scan the whole stack, but that's O(n), and the problem demands O(1). Scanning on every call is off the table.",
      },
      {
        label: "Remember the min as you go",
        text: "Since pushes and pops only ever happen at the top, the minimum can only change at the top too. So keep a second stack that runs in lockstep with the main one. Every time you push a value, also push \"the smallest value seen so far up to this point\" onto the min stack. That's `min(new value, current min on top)`.",
      },
      {
        label: "Why this stays correct through pops",
        text: "Because the min stack grows and shrinks together with the main stack, its top always reflects the minimum of exactly the elements currently present. Pop one off the main stack, pop one off the min stack, and the new top of the min stack is automatically the min of what remains, no recomputation. `getMin` is just \"peek the top of the min stack,\" O(1).",
      },
      {
        label: "Complexity",
        text: "O(1) for every operation. Space is O(n): the min stack doubles the storage, which is the trade for constant-time minimums.",
      },
    ],
    insight:
      "The whole trick: the minimum only changes at the top, so a parallel stack of running minimums keeps the answer ready at all times, no searching.",
    language: "python",
    code: `class MinStack:

    def __init__(self):
        self.stack = list()
        self.min_left = list()

    def push(self, value: int) -> None:
        self.stack.append(value)
        if not self.min_left:
            self.min_left.append(value)
        else:
            self.min_left.append(min(self.min_left[-1], value))

    def pop(self) -> None:
        self.min_left.pop()
        return self.stack.pop()

    def top(self) -> int:
        return self.stack[-1]

    def getMin(self) -> int:
        return self.min_left[-1]`,
    learned: [
      "Inside a class method, every attribute needs `self.`: `stack` alone is an undefined name, `self.stack` is the object's data. Python makes this explicit where Java hides it behind `this`.",
      "The two stacks must push and pop together to stay in sync. If a `pop` only touches one of them, the min stack drifts out of alignment and `getMin` starts lying.",
      "`self.min_left[-1]` peeks the top without removing it: the running min is always sitting right there.",
    ],
    gotchas: [
      "No empty-guards in `pop`, `top` or `getMin`: the problem guarantees they're only called on a non-empty stack. The one check that stays is in `push`, and it isn't a guard: on the very first push there's no current minimum yet, so `self.min_left[-1]` would crash.",
    ],
  },
  23: {
    id: 23,
    date: "2026-12-11",
    lcNumber: 150,
    tc: "O(n)",
    summary:
      "Given tokens in Reverse Polish (postfix) Notation, where operands come before their operator, evaluate the expression and return the integer result. Operators are `+ - * /`; division truncates toward zero.",
    approach: [
      {
        label: "Recognise it as postfix → stack",
        text: "Reverse Polish Notation is postfix: `[\"2\",\"1\",\"+\"]` means \"2, 1, then add.\" The defining property is that an operator acts on the two most recent operands. \"Most recent, in reverse order\" is the exact signature of a stack, so RPN evaluation is a textbook stack problem.",
      },
      {
        label: "The one scan",
        text: "Walk the tokens left to right. If it's a number, push it. If it's an operator, pop the two most recent numbers, apply the operator, and push the result back. By the end, the single value left on the stack is the answer.",
      },
      {
        label: "Operand order matters: the first pop is the right-hand operand",
        text: "A stack is LIFO, so the first value you pop was pushed last, which is the right operand. The second pop is the left. For `[\"13\",\"5\",\"/\"]` you must compute `13 / 5`, not `5 / 13`. Order is irrelevant for `+` and `*` (commutative) but wrong order silently breaks `-` and `/`.",
      },
      {
        label: "Convert on push",
        text: "Push numbers as `int(token)` so the stack holds integers and arithmetic is plain integer math. Keeping them as strings would force string-concatenation hacks later.",
      },
      {
        label: "Division truncates toward zero: use `int(a / b)`, not `//`",
        text: "The problem specifies truncation toward zero. Python's `//` is floor division (rounds toward −∞), which gives wrong answers on negatives: `6 // -132` is `-1`, but the required truncated result is `0`. `int(a / b)` does float division then chops the fraction toward zero, giving the correct `0`.",
      },
      {
        label: "Why RPN is a Medium and not a Hard: the notation does the work",
        text: "Postfix needs no parentheses and no operator precedence. The order of operations is already encoded in the token order, so `(3 + 4) × (5 + 6)` is just `3 4 + 5 6 + ×`, evaluable in a single left-to-right scan. That's the entire reason this problem is a clean one-stack pass with no precedence logic. The harder cousin is infix evaluation (a normal `3 + 4 * 5`), where you must handle precedence and parentheses yourself: that's the shunting-yard algorithm, and it's what \"Basic Calculator\" problems test. Here, the postfix form hands you all of that for free.",
      },
      {
        label: "Complexity",
        text: "O(n) time: one pass, each token pushed/popped a constant number of times. O(n) space for the stack.",
      },
    ],
    insight:
      "The core idea: postfix evaluation is a single stack pass (push operands, and on each operator pop two, compute, push back) with two Python-specific traps: the first pop is the right operand, and division needs `int(a / b)` not `//`.",
    language: "python",
    code: `class Solution:
    def evalRPN(self, tokens: list[str]) -> int:
        stack = []
        ops = {
            "+": lambda a, b: a + b,
            "-": lambda a, b: a - b,
            "*": lambda a, b: a * b,
            "/": lambda a, b: int(a / b)
        }

        for token in tokens:
            if token in ops:
                right = stack.pop()
                left = stack.pop()
                stack.append(ops[token](left, right))
            else:
                stack.append(int(token))
        return stack.pop()`,
    learned: [
      "A dict of lambdas maps each operator to its operation, so the two pops are written once and `ops[token](left, right)` dispatches to the right function. Cleaner than repeating pop-pop-append per operator, and far safer than `eval` (which runs arbitrary code: an interview red flag and a security hole).",
      "`lambda a, b: a + b` is a one-line nameless function: `lambda args: expression`, auto-returning the expression. Perfect for small throwaway functions stored in a table.",
      "The first value popped is the right operand (LIFO), the second is the left. This only bites on non-commutative operators, so it's an easy silent bug.",
      "`int(a / b)` truncates toward zero; `a // b` floors toward −∞. They disagree on negatives, and this problem specifically tests that: Python's integer division doesn't match C/Java's on negative results.",
    ],
    gotchas: [
      "Never use `//` when truncation toward zero is required: `int(a / b)` is the correct idiom. And the `int()` must wrap the float from `/`; wrapping `a // b` is too late, the floor already happened.",
      "Check `if token in ops` to distinguish operators from operands: simpler and clearer than checking against a separate set, since the dict already lists the operators.",
    ],
  },
  24: {
    id: 24,
    date: "2026-12-25",
    lcNumber: 22,
    tc: "O(4ⁿ/√n)",
    summary:
      "Given `n` pairs of parentheses, generate all combinations of well-formed (balanced) parentheses strings.",
    approach: [
      {
        label: "Why not brute force",
        text: "You could generate every possible string of `n` opens and `n` closes and filter out the invalid ones, but that wastes huge effort building strings like `))((` that are obviously broken. The smarter route only ever builds valid prefixes, abandoning a branch the moment it would break the rules. That's backtracking.",
      },
      {
        label: "Build the string one bracket at a time, with two rules",
        text: "At each step you decide to add `(` or `)`. Two constraints guarantee you only ever form well-formed strings: add `(` only while you still have opens left (`open_count < n`), and add `)` only when there's an unmatched `(` to close (`close_count < open_count`). These two rules make every string you build valid by construction: no `)` ever appears without a matching `(` before it, and you never exceed `n` opens.",
      },
      {
        label: "The base case: a complete valid string",
        text: "When you've placed all `n` opens and all `n` closes, the string has length `2n` and is guaranteed balanced. Record it and stop recursing down that branch.",
      },
      {
        label: "Explore both choices at each step",
        text: "Whenever both rules allow, the recursion tries adding `(` and adding `)`, branching into two paths. This explores a tree of partial strings; the two rules prune any branch that would go invalid, so you never waste work on broken strings. For n = 2, at `\"(\"` both rules permit a move, so the recursion forks: `\"(())\"` down one path, `\"()()\"` down the other.",
      },
      {
        label: "Where the \"backtrack\" (undo) happens: it's automatic here",
        text: "Because each recursive call receives `current + \"(\"` (a brand-new string), the `current` at the calling level is never modified. When that call returns, `current` is still intact, ready for the other choice. Strings are immutable, so \"adding\" a bracket forks a fresh string rather than mutating: the undo is built in, no explicit removal needed.",
      },
      {
        label: "Complexity",
        text: "The number of valid strings is the nth Catalan number, and the work is proportional to that times the string length: roughly O(4ⁿ / √n). Space is O(n) for the recursion depth (plus the output).",
      },
    ],
    insight:
      "The core idea: grow a string bracket by bracket, guarding each addition with \"opens left?\" and \"a `(` to close?\", so every completed string is valid by construction, and the recursion branches through all of them.",
    language: "python",
    code: `class Solution:
    def generateParenthesis(self, n: int) -> list[str]:
        result = []
        self.backtrack("", 0, 0, n, result)
        return result

    def backtrack(self, current: str, open_count: int, close_count: int, n: int, result: list[str]) -> None:
        if open_count == n and close_count == n:
            result.append(current)
            return

        if open_count < n:
            self.backtrack(current + "(", open_count + 1, close_count, n, result)

        if close_count < open_count:
            self.backtrack(current + ")", open_count, close_count + 1, n, result)`,
    learned: [
      "Backtracking builds valid candidates incrementally and prunes early: it only ever extends a valid prefix, so it never constructs (or has to filter out) broken strings. The two guard conditions are the pruning.",
      "The two rules encode well-formedness directly: `open_count < n` caps total opens; `close_count < open_count` ensures every `)` closes a real `(`. Together they make every completed string valid with no post-check.",
      "With the string style (`current + \"(\"`), the undo is automatic: immutable strings mean each branch works on its own copy, so the parent's `current` is never disturbed. (A list style with `.append()`/`.pop()` makes the backtrack explicit instead, and is marginally faster by avoiding string copies.)",
      "As a separate method, `backtrack` must receive `n` and `result` as parameters (a nested function would see them via closure). `result` is a shared mutable list: all calls `.append()` to the same one, so it's mutated in place, not returned.",
    ],
    gotchas: [
      "The `)` guard is `close_count < open_count`, not `close_count < n`. Comparing against `open_count` is what forbids closing a bracket that was never opened. Comparing against `n` would allow invalid strings like `())(`.",
      "The base case must mean \"all brackets placed\". Checking only `open_count == n` records incomplete strings (for n = 2 it would record `((`). Checking `len(current) == 2 * n` actually works too, because the guards keep `close ≤ open ≤ n`, so a full-length string always has both counts at `n`.",
    ],
  },
  25: {
    id: 25,
    date: "2026-12-12",
    lcNumber: 739,
    tc: "O(n)",
    summary:
      "Given daily temperatures, return an array where `answer[i]` is how many days you wait after day `i` for a warmer temperature, or `0` if none ever comes.",
    approach: [
      {
        label: "The question each day is really asking",
        text: "\"Which earlier days are still waiting for a warmer temperature, and does today resolve any of them?\" When a warm day arrives, it answers the days closest behind it first: the most recent unresolved days. \"Most recent first\" is LIFO, which points to a stack.",
      },
      {
        label: "Store indices, not temperatures",
        text: "The answer is a distance in days. If the stack held temperatures, you couldn't compute the gap. Holding indices makes the wait just `current_index − resolved_index`. So the stack keeps indices of days that haven't yet found a warmer day.",
      },
      {
        label: "The monotonic stack",
        text: "Walk the array. For each day `i`, while the stack is non-empty and today is warmer than the day on top (`temperatures[i] > temperatures[stack[-1]]`), that top day has found its warmer day: pop it and set `answer[popped] = i − popped`. Keep popping as long as today beats the new top. Then push `i`, since it's now waiting for its own warmer day. The stack always holds indices in decreasing temperature order: that's the \"monotonic\" part.",
      },
      {
        label: "Why one warm day can resolve many",
        text: "A sudden warm day pops a whole run of cooler days off the stack in one `while` loop: each of them was waiting, and today answers them all at once. Days left on the stack at the end never found anything warmer, so their `0` default stands.",
      },
      {
        label: "Complexity",
        text: "O(n) time: every index enters and leaves the stack at most once. O(n) space for the stack and the answer array.",
      },
    ],
    insight:
      "The core idea: keep a stack of indices still waiting for a warmer day, in decreasing-temperature order. Each new day pops and resolves every waiting day it's warmer than, and the index gap is the wait.",
    language: "python",
    code: `class Solution:
    def dailyTemperatures(self, temperatures: list[int]) -> list[int]:
        answer = [0] * len(temperatures)
        stack = []

        for t_ind in range(len(temperatures)):
            while stack and temperatures[t_ind] > temperatures[stack[-1]]:
                pop_ind = stack.pop()
                answer[pop_ind] = t_ind - pop_ind
            stack.append(t_ind)

        return answer`,
    learned: [
      "The monotonic stack pattern (\"for each element, find the next one that's greater/smaller\") stores indices and keeps them in sorted-by-value order. A new element pops everything it beats, resolving each in O(1). It runs on `append`, `pop`, and `stack[-1]` inside a `while`.",
      "A stack (LIFO), not a queue (FIFO), because a warmer day resolves the most recent waiting days first. Reaching for a queue here is what makes the logic tangle: it processes from the wrong end.",
      "Store indices so the answer (`i − popped`) is a distance, not a value comparison.",
      "`answer = [0] * n` is safe here and doubles as the default for never-resolved days: ints are immutable, so you only ever repoint a slot (`answer[i] = ...`), never mutate a shared object. (The `[[]] * n` trap only applies to mutable elements.)",
    ],
    gotchas: [
      "The pop loop is a `while`, not an `if`: a single warm day can clear several waiting days off the stack at once.",
      "`stack and temperatures[i] > temperatures[stack[-1]]`: the `and` short-circuits, so `stack[-1]` is only read when the stack is non-empty, avoiding an index error on an empty stack.",
      "Each index is pushed once and popped at most once, so despite the nested `while`, the whole thing is O(n), not O(n²).",
    ],
  },
  26: {
    id: 26,
    date: "2026-12-15",
    lcNumber: 853,
    tc: "O(n log n)",
    summary:
      "n cars head toward a target mile, each with a start position and speed. A faster car behind catches up to a slower one and then travels at the slower speed: it can't pass. A fleet is one or more cars bunched together. Count how many fleets reach the target.",
    approach: [
      {
        label: "Turn each car into a single number: its time to the target",
        text: "A car at `pos` with speed `spd` would reach the target in `(target − pos) / spd` hours if nothing blocked it. This collapses position and speed into one comparable value: arrival time. Two cars end up in the same fleet based entirely on how these times relate.",
      },
      {
        label: "Process from the car closest to the target, going backward",
        text: "Sort cars by position descending. The car nearest the target leads: nothing ahead of it to catch. Then consider each car behind it, in order. This direction is essential: whether a car forms its own fleet depends on the fleet ahead of it, so you must know the leaders before the followers.",
      },
      {
        label: "The merge rule",
        text: "Keep the current lead fleet's arrival time. For each car behind: if its solo time is greater than the lead, it's slower, arrives later and can never catch up, so it starts a new fleet and becomes the new lead. If its time is ≤ the lead, it would arrive sooner unimpeded, but it's stuck behind and merges into the fleet ahead, arriving at the fleet's (later) time: not a new fleet.",
      },
      {
        label: "Why compare against the max (the lead)",
        text: "When a car merges, the fleet travels at the slower speed, so the fleet's arrival time is the larger of the two. That larger time is what the next car behind must clear to stay separate, so you carry the running max as the lead, and only a car exceeding it breaks away.",
      },
      {
        label: "Complexity",
        text: "O(n log n) time: dominated by the sort; the single pass afterward is O(n). Space O(n) for the paired-and-sorted list.",
      },
    ],
    insight:
      "The core idea: convert each car to its unobstructed arrival time, walk from the front of the pack backward, and count a new fleet every time a car arrives later than the fleet ahead, because a later car can never be caught.",
    language: "python",
    code: `class Solution:
    def carFleet(self, target: int, position: list[int], speed: list[int]) -> int:
        pos_speed = sorted(zip(position, speed), reverse=True)
        total_fleets, max_curr_fleet_moves = 0, 0

        for pos, spd in pos_speed:
            curr_moves = (target - pos) / spd
            if curr_moves > max_curr_fleet_moves:
                total_fleets += 1
                max_curr_fleet_moves = curr_moves

        return total_fleets`,
    alternative: {
      label: "The stack version, and why it's the same thing",
      text: "This is usually filed as a stack problem. The canonical form pushes each new fleet's arrival time onto a stack:",
      code: `class Solution:
    def carFleet(self, target: int, position: list[int], speed: list[int]) -> int:
        stack = []
        for pos, spd in sorted(zip(position, speed), reverse=True):
            time = (target - pos) / spd
            if not stack or time > stack[-1]:
                stack.append(time)      # arrives later → new fleet
        return len(stack)`,
      footer:
        "You push a car's time only when it's greater than the top (the current lead), because a later-arriving car can't be caught and leads its own fleet. A car with a smaller-or-equal time merges forward and never goes on the stack. The answer is the stack's size. But notice: you only ever read the top of this stack, never anything deeper, and the times pushed are strictly increasing. So the stack degenerates into two facts: its top (the lead time) and its height (the fleet count). My solution replaces the stack body with `max_curr_fleet_moves` (the top) and `total_fleets` (the size). Same algorithm, minus a structure I'd never fully use.",
    },
    learned: [
      "Collapsing two parameters (position, speed) into one comparable quantity (arrival time) is what makes the problem tractable: fleet membership is entirely a question of relative arrival times.",
      "`sorted(zip(a, b), reverse=True)` pairs two parallel lists into tuples and sorts them by the first element (position) descending, keeping each car's speed glued to its position through the sort.",
      "A \"stack\" that you only ever read at its top, with monotonic contents, collapses to a single variable plus a counter. Recognising that is a better grasp than rote-pushing: it's the difference between knowing the pattern and knowing why it works.",
    ],
    gotchas: [
      "Use true division `/`, not `//`. Integer division truncates, so cars arriving at 3.0 and 3.5 would both floor to 3 and falsely merge. The exact float time keeps distinct arrivals distinct.",
      "Direction matters: sort descending by position and process closest-to-target first. Going the other way, you'd be deciding a car's fate before knowing the fleet ahead of it.",
      "Starting the lead at 0 is safe: every car's time is strictly positive (positions are below the target), so the first (closest) car always counts as a fleet.",
    ],
  },
  28: {
    id: 28,
    date: "2026-11-25",
    lcNumber: 704,
    tc: "O(log n)",
    summary:
      "Given a sorted ascending array and a target, return the target's index, or `-1` if it's not there. Must run in O(log n).",
    approach: [
      {
        label: "Use what \"sorted\" gives you",
        text: "In an unsorted array you'd have to check every element, O(n). But sorted means you can make a decision at the middle and throw away half the array in one shot. That's the whole reason the problem hands you a sorted input.",
      },
      {
        label: "Look at the middle, then halve",
        text: "Check the middle element. If it's the target, done. If the target is smaller, it can only be in the left half, so discard everything from the middle rightward. If it's larger, keep only the right half. Each step the search window shrinks by half.",
      },
      {
        label: "Why that's O(log n)",
        text: "Halving the window each step means after k steps you're down to n / 2^k elements. The number of halvings before you're left with one element is log₂(n), so the work is O(log n), not O(n).",
      },
      {
        label: "Knowing when to give up",
        text: "The window is defined by two bounds, `front` and `rear`. Each step moves one of them past the middle (`mid - 1` or `mid + 1`). If the target isn't present, the window keeps shrinking until `front` overtakes `rear`. That crossover means \"nowhere left to look,\" so return `-1`.",
      },
      {
        label: "Complexity",
        text: "O(log n) time. This recursive version uses O(log n) space for the call stack; an iterative `while front <= rear` loop does the same in O(1) space and is the more common interview form.",
      },
    ],
    insight:
      "The core move is \"the middle lets me discard half,\" and the whole efficiency comes from halving instead of scanning.",
    language: "python",
    code: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        return self.binarySearch(nums, target, 0, len(nums) - 1)

    def binarySearch(self, nums: list[int], target: int, front: int, rear: int) -> int:
        if front > rear:
            return -1

        mid = (rear + front) // 2

        if nums[mid] == target:
            return mid
        elif target < nums[mid]:
            return self.binarySearch(nums, target, front, mid - 1)
        else:
            return self.binarySearch(nums, target, mid + 1, rear)`,
    learned: [
      "The midpoint is `(front + rear) // 2`: the average of the two bounds, giving an absolute index into the array. A tempting mistake is `(rear - front) // 2`, which is a length offset from zero, not a real position. It can land outside the window, and only works by accident when `front` is 0.",
      "The `front > rear` base case is what makes a missing target terminate instead of recursing forever or running off the array. When the bounds cross, every index has been ruled out.",
      "Methods calling other methods on the same class need `self.`: the recursive call is `self.binarySearch(...)`, not a bare name.",
    ],
    gotchas: [
      "`front > rear` must be checked first, before computing `mid`. Otherwise on an empty window you'd index into nothing.",
      "Moving to `mid - 1` / `mid + 1` (not just `mid`) is essential. Recursing with `mid` still inside the window on a missing target would loop forever, since the window would stop shrinking.",
    ],
  },
  29: {
    id: 29,
    date: "2026-11-28",
    lcNumber: 74,
    tc: "O(log(m·n))",
    summary:
      "Given an m x n matrix where each row is sorted and every row's first element is greater than the previous row's last element, decide if a target exists. Must run in O(log(m·n)).",
    approach: [
      {
        label: "What the structure buys you",
        text: "The two properties together mean the matrix is really one big sorted sequence, just folded into rows. Each row covers a continuous range of values, and the rows don't overlap. So any target can live in at most one row: the one whose range it falls inside.",
      },
      {
        label: "Two binary searches, not one scan",
        text: "The O(log(m·n)) requirement rules out scanning rows one by one. But a binary search finds the right row in O(log m), and a second binary search finds the target within that row in O(log n). Two logarithmic steps, stacked.",
      },
      {
        label: "Step one: find the candidate row",
        text: "Binary search over the rows. For the middle row, check whether the target sits between its first element and its last element. If yes, that's the row. If the target is bigger than the row's last element, the row is too low: go down. If it's smaller than the row's first element, go up. If no row contains it, report \"not found.\"",
      },
      {
        label: "Step two: search within the row",
        text: "Once you have the row, it's a plain sorted array. Standard binary search on that single row finds the target or concludes it's absent.",
      },
      {
        label: "Why it meets the bound",
        text: "O(log m) to pick the row plus O(log n) to search it is O(log m + log n), and since log m + log n = log(m·n), that's exactly the required complexity: not faster, but precisely on target.",
      },
      {
        label: "Complexity",
        text: "O(log m + log n) = O(log(m·n)) time. Space is O(log m + log n) for the recursion stacks; an iterative version would be O(1).",
      },
    ],
    insight:
      "The whole idea rests on the non-overlap guarantee: because rows don't share value ranges, finding the one row a target could belong to is itself a clean binary search.",
    language: "python",
    code: `class Solution:
    def searchMatrix(self, matrix: list[list[int]], target: int) -> bool:
        m = len(matrix)
        n = len(matrix[0])

        row = self.getRow(matrix, target, 0, m - 1, n - 1)

        if row != -1:
            return self.binarySearchRow(matrix, target, 0, n - 1, row)

        return False

    def getRow(self, matrix: list[list[int]], target: int, t: int, b: int, length: int) -> int:
        if t > b:
            return -1

        mid = t + (b - t) // 2

        if target >= matrix[mid][0] and target <= matrix[mid][length]:
            return mid
        elif target > matrix[mid][length]:
            return self.getRow(matrix, target, mid + 1, b, length)
        elif target < matrix[mid][0]:
            return self.getRow(matrix, target, t, mid - 1, length)

    def binarySearchRow(self, matrix: list[list[int]], target: int, left: int, right: int, row: int) -> bool:
        if left > right:
            return False

        mid = left + (right - left) // 2

        if target == matrix[row][mid]:
            return True
        elif target > matrix[row][mid]:
            return self.binarySearchRow(matrix, target, mid + 1, right, row)
        elif target < matrix[row][mid]:
            return self.binarySearchRow(matrix, target, left, mid - 1, row)`,
    learned: [
      "Binary search bounds must be passed as last indices (`m - 1`, `n - 1`), not lengths. Passing the count reads one slot past the end: `matrix[mid][n]` doesn't exist, the last column is `n - 1`.",
      "When a function returns an index, you can't use `0` as the \"not found\" signal: `0` is a real row. Use `-1`, and check `if row != -1`, otherwise a target in the very first row gets silently rejected as missing.",
      "O(log m + log n) and O(log(m·n)) are the same complexity: logs of a product add. Matching the required bound doesn't always mean a single clever pass; two stacked binary searches land on it just as well.",
    ],
    gotchas: [
      "The row-match test needs the right direction: target >= row's first AND target <= row's last. Getting the inequalities backward makes the condition almost never true, sending every search down the wrong branch.",
      "Methods calling sibling (or themselves recursively) methods need `self.`: a bare name raises `NameError`, which is easy to overlook when the logic looks right.",
    ],
  },
  30: {
    id: 30,
    date: "2026-11-29",
    lcNumber: 875,
    tc: "O(n · log(max(piles)))",
    summary:
      "Koko has n piles of bananas and h hours before the guards return. She picks an eating speed k (bananas per hour) and spends each hour on a single pile: if a pile has fewer than k left, she finishes it and idles the rest of that hour. Find the minimum k that lets her finish all piles within h hours.",
    approach: [
      {
        label: "Spot that it's binary search, even with no sorted array",
        text: "There's no array to search here, so what gets searched? The answer itself. The possible speeds form a range, and that range has a clean yes/no structure: some speeds are fast enough to finish in time, some aren't. That \"sorted line of yes/no\" is exactly what binary search thrives on.",
      },
      {
        label: "Pin down the search range",
        text: "The slowest speed worth trying is 1 (she has to eat at least one banana an hour). The fastest speed that ever helps is `max(piles)`: at that speed she clears any pile in a single hour, so going faster can't beat one-pile-per-hour. So k lives somewhere in 1 … `max(piles)`.",
      },
      {
        label: "The monotonic property that makes it work",
        text: "If a speed k finishes in time, every faster speed also finishes in time. If k is too slow, every slower speed is also too slow. So as you scan speeds from low to high, there's a single crossover point: \"too slow\" flips to \"fast enough\" exactly once. Binary search finds that boundary.",
      },
      {
        label: "Checking a single speed",
        text: "For a fixed k, how long does she need? For one pile of size p, that's p divided by k, rounded up, because a leftover handful still costs a whole hour. The integer way to round up a division is `(p + k - 1) // k`, which avoids floating-point errors on large values. Sum that over every pile for the total hours.",
      },
      {
        label: "Searching for the boundary, not an exact match",
        text: "This is the subtle part. You're not looking for a speed that takes exactly h hours: a speed that finishes early is perfectly fine. So the decision is just two-way: if total hours ≤ h, this speed works, but a slower one might too, so search left for something smaller; if total hours > h, it's too slow, search right. When the bounds cross, `left` has landed precisely on the smallest workable speed.",
      },
      {
        label: "Complexity",
        text: "O(n · log(max(piles))) time: log(max(piles)) binary-search steps, each doing an O(n) scan of the piles. Space is O(log(max(piles))) for the recursion stack (an iterative loop would make it O(1)).",
      },
    ],
    insight:
      "The core realization: binary-search the answer space (speeds), use a monotonic \"fast enough?\" test as the comparison, and converge on the boundary rather than an exact value.",
    language: "python",
    code: `class Solution:
    def minEatingSpeed(self, piles: list[int], h: int) -> int:
        right = max(piles)
        min_k = self.binarySearch(1, right, piles, h)
        return min_k

    def binarySearch(self, left: int, right: int, piles: list[int], h: int) -> int:
        if left > right:
            return left

        mid = left + (right - left) // 2
        total_hrs = self.totalHours(piles, mid)

        if total_hrs <= h:
            return self.binarySearch(left, mid - 1, piles, h)
        else:
            return self.binarySearch(mid + 1, right, piles, h)

    def totalHours(self, piles: list[int], k: int) -> int:
        total_hrs = 0
        for each in piles:
            total_hrs += (each + k - 1) // k
        return total_hrs`,
    learned: [
      "Binary search isn't only for arrays. When the answer is a number in a known range and \"does this value work?\" is monotonic (once true, stays true), you can binary-search the answer directly, often called \"binary search on the answer.\"",
      "`(p + k - 1) // k` is integer ceiling division: \"divide and round up\" without floats. Safer than `math.ceil(p / k)` when values reach 10⁹, where float precision can quietly fail.",
      "Searching for a boundary means a two-way branch (`<=` goes one way, `>` the other) and returning `left` when the bounds cross, not a three-way split hunting for an exact hit. There's no \"equals\" case, because finishing early is just as valid as finishing exactly on time.",
    ],
    gotchas: [
      "Start the search at speed 1, never 0: speed 0 would divide by zero in the hours calculation, and eating nothing per hour is meaningless anyway.",
      "The base case must return `left`, not `-1`. The problem always has a solution, so this isn't a presence check: when the window closes, `left` is the minimum workable speed. Returning a \"not found\" sentinel would discard the answer you just converged on.",
      "Don't treat `total_hrs == h` as special. Folding it into the `<= h` branch is what lets the search keep pushing toward a smaller speed.",
    ],
  },
  31: {
    id: 31,
    date: "2026-12-11",
    lcNumber: 153,
    tc: "O(log n)",
    summary:
      "A sorted ascending array has been rotated some number of times (e.g. `[0,1,2,4,5,6,7]` → `[4,5,6,7,0,1,2]`). Find the minimum element. Must run in O(log n).",
    approach: [
      {
        label: "O(log n) means binary search, but on what?",
        text: "There's no target value to find, so this isn't a \"search for x\" problem. Instead you're searching for a boundary: the single point where the array \"drops\" from a high value back down to the minimum. That drop point is the minimum.",
      },
      {
        label: "The structure a rotation leaves behind",
        text: "Rotating a sorted array produces two ascending runs, a higher run followed by a lower run, with one drop between them. The minimum sits exactly at the start of the lower run. Everything left of it is larger (the high run); everything from it rightward is the sorted tail. So you just need to binary-search for where that drop is.",
      },
      {
        label: "Compare mid to right, not to neighbours",
        text: "The clean test is `nums[mid]` versus `nums[right]`. If `nums[mid] > nums[right]`, the right end is smaller than mid, so the drop (and the min) must be after mid: move `left = mid + 1`. If `nums[mid] <= nums[right]`, then mid-to-right is already in order, so the min is at mid or to its left: move `right = mid`, keeping mid because it might be the min.",
      },
      {
        label: "Why right = mid, not mid - 1",
        text: "This is the crucial difference from exact-target binary search. When mid could itself be the answer, you can't discard it: you shrink the window to include it. That's also why the loop is `while left < right` (strict), so the two bounds converge onto a single surviving index rather than crossing.",
      },
      {
        label: "The non-rotated case falls out for free",
        text: "For an already-sorted array like `[11,13,15,17]`, `nums[mid] <= nums[right]` holds every time, so `right` keeps shrinking to index 0 and returns `nums[0]`. No special \"is it rotated?\" check needed.",
      },
      {
        label: "Complexity",
        text: "O(log n) time: the window halves each step. O(1) space: just two pointers.",
      },
    ],
    insight:
      "The core idea: a rotation creates exactly one drop, the minimum lives at that drop, and comparing `mid` against the right end tells you which half the drop is in. A boundary binary search that converges on it.",
    language: "python",
    code: `class Solution:
    def findMin(self, nums: list[int]) -> int:
        left, right = 0, len(nums) - 1

        while left < right:
            mid = left + ((right - left) // 2)
            if nums[mid] > nums[right]:
                left = mid + 1
            else:
                right = mid

        return nums[left]`,
    learned: [
      "Binary search isn't only for finding a value: it finds boundaries too. Here there's no target; you search for the one place the array drops, using a comparison that tells you which half it lives in.",
      "Comparing `nums[mid]` to `nums[right]` is the robust choice. Comparing to `nums[left]` breaks on an array that isn't rotated at all (like `[1,2,3,4,5]`): `nums[mid] >= nums[left]` points you right, but the minimum is at the far left. The right-end comparison identifies the drop's half every time.",
      "`right = mid` (not `mid - 1`) when mid might be the answer: you shrink the window to keep the candidate, paired with a strict `while left < right` so the bounds converge instead of overshooting. This is the \"boundary search\" shape, distinct from exact-match search which uses `mid ± 1` and `<=`.",
    ],
    gotchas: [
      "Only ever read `nums[mid]` and `nums[right]`, both always valid indices. Reaching for `nums[mid + 1]` or `nums[mid - 1]` (to detect the valley by its neighbours) introduces out-of-bounds risk and forces messy small-window special cases. The compare-to-right approach needs none of that.",
      "Keep the loop condition strict (`<`), not `<=`. With `right = mid`, a `<=` loop could spin without shrinking and never terminate.",
    ],
  },
  35: {
    id: 35,
    date: "2026-11-26",
    lcNumber: 206,
    tc: "O(n)",
    summary:
      "Given the head of a singly linked list, reverse it and return the new head. Example: `1 → 2 → 3 → 4 → 5` becomes `5 → 4 → 3 → 2 → 1`.",
    approach: [
      {
        label: "What reversing actually means",
        text: "In a singly linked list, each node points forward to the next one. Reversing means flipping every one of those arrows to point backward instead. So the real task is: visit each node and make its `next` pointer aim at the node that came before it.",
      },
      {
        label: "The danger of flipping in place",
        text: "The moment you change `curr.next` to point backward, you've lost your only link to the rest of the list ahead. So before you overwrite that pointer, you must stash where you were about to go.",
      },
      {
        label: "Three pointers do the whole job",
        text: "Walk the list with `prev` (the node behind you, starting at `None`), `curr` (the node you're on), and a temporary `next_node` (the node ahead). For each node: save `next_node = curr.next`, flip `curr.next = prev`, then slide all three forward: `prev` becomes `curr`, `curr` becomes `next_node`. When `curr` falls off the end (becomes `None`), `prev` is sitting on the last node you processed, which is the new head.",
      },
      {
        label: "Why prev is the answer",
        text: "The original head becomes the new tail (it ends up pointing at `None`), and the original tail becomes the new head. When the loop ends, `curr` is `None` and `prev` is exactly that final node, so return `prev`.",
      },
      {
        label: "Complexity",
        text: "O(n) time: each node is visited exactly once. O(1) space: only three pointers, no extra structures.",
      },
    ],
    insight:
      "The one thing to internalize: save the next pointer before you overwrite it, or you strand the rest of the list.",
    language: "python",
    code: `class Solution:
    def reverseList(self, head: ListNode | None) -> ListNode | None:
        prev_node = None
        curr_node = head

        while curr_node:
            next_node = curr_node.next
            curr_node.next = prev_node
            prev_node = curr_node
            curr_node = next_node

        return prev_node`,
    learned: [
      "These three pointers are scratch variables for a single traversal, so they're plain locals, not `self.` attributes. `self.` is only for state that must outlive the method or be shared across calls; temporary bookkeeping stays local.",
      "`while curr_node:` reads more naturally than an explicit check and does the same thing (a non-`None` node is truthy). If you do write it out, use `while curr_node is not None`, not `!= None`: Python compares to `None` with `is`.",
      "The order of the four lines inside the loop is not interchangeable: save next, flip, advance prev, advance curr. Flip before you've saved, and you lose the rest of the list.",
    ],
    gotchas: [
      "An empty list (`head = None`) works with no special case: the loop never runs and `prev` stays `None`, which is the correct reversed-empty answer.",
    ],
  },
  36: {
    id: 36,
    date: "2026-11-28",
    lcNumber: 21,
    tc: "O(n + m)",
    summary:
      "Given the heads of two sorted linked lists, splice them into one sorted list and return its head. The merged list should reuse the existing nodes.",
    approach: [
      {
        label: "The core picture",
        text: "Both lists are already sorted, so the next node in the merged result is always whichever of the two current heads is smaller. The job is to weave the two lists together without building anything new.",
      },
      {
        label: "Handle the empty cases first",
        text: "If either list is empty, there's nothing to merge: just return the other one.",
      },
      {
        label: "Make list1 the smaller-headed list",
        text: "The whole method walks `list1` and splices `list2` in. For that to work cleanly, `list1` must start with the smaller head. If it doesn't, swap the two pointers up front (and remember the head is whichever one wins). This guarantees the first walk always makes progress, so the \"previous\" pointer is always set before we use it.",
      },
      {
        label: "Walk, splice, swap",
        text: "Advance along `list1` as long as its value is ≤ the current `list2` head, keeping a `prev` pointer. The moment `list1`'s value overshoots (or `list1` ends), `prev` is the last node that still belongs before `list2`'s head, so point `prev.next` at `list2`. Then swap the two pointers: the list we were walking becomes the one we hold back, and vice versa. Keep going until one list empties.",
      },
      {
        label: "Why it terminates correctly",
        text: "When `list1` runs out, the final `prev.next = list2` has already attached the entire remaining sorted tail. After the swap one pointer becomes `None`, and the loop ends. Everything is already linked.",
      },
      {
        label: "Complexity",
        text: "O(n + m) time: every node is visited once. O(1) space: nodes are relinked in place, nothing is copied.",
      },
    ],
    insight:
      "As long as the current node's value stays below the other list's head, keep moving; the instant it doesn't, stitch across and switch which list you're advancing.",
    language: "python",
    code: `class Solution:
    def mergeTwoLists(self, list1: ListNode | None, list2: ListNode | None) -> ListNode | None:
        if list1 is None:
            return list2
        if list2 is None:
            return list1

        if list1.val <= list2.val:
            head = list1
        else:
            head = list2
            temp = list1
            list1 = list2
            list2 = temp

        while list1 is not None and list2 is not None:

            while list1 is not None and list1.val <= list2.val:
                prev_node = list1
                list1 = list1.next

            prev_node.next = list2
            temp = list1
            list1 = list2
            list2 = temp

        return head`,
    alternative: {
      label: "The standard approach: a dummy node",
      text: "The more common, interview-expected way uses a dummy node: a throwaway node placed before the result, with a `tail` pointer that always sits at the end of the merged list. You compare the two heads, append the smaller to `tail.next`, and move `tail` forward, with no special-casing of the first node or which list is smaller.",
      code: `class Solution:
    def mergeTwoLists(self, list1: ListNode | None, list2: ListNode | None) -> ListNode | None:
        dummy = ListNode()
        tail = dummy

        while list1 and list2:
            if list1.val <= list2.val:
                tail.next = list1
                list1 = list1.next
            else:
                tail.next = list2
                list2 = list2.next
            tail = tail.next

        tail.next = list1 if list1 else list2

        return dummy.next`,
      footer:
        "Same O(n + m) time and O(1) space, but far fewer edge cases to trip over. The dummy node absorbs the \"first node\" problem entirely, which is why it's the pattern worth memorizing for linked-list building.",
    },
    learned: [
      "Forcing `list1` to be the smaller-headed list up front is what keeps `prev_node` always defined: the inner loop is guaranteed to run at least once each pass, so we never splice with an unset pointer.",
      "The outer condition must be `and`, not `or`. When one list empties, the last `prev_node.next = list2` has already attached the rest; with `or` the loop would re-enter and crash reading `.val` on a `None`.",
      "Swapping the two pointers after each splice is what lets a single inner loop handle \"whichever list is currently smaller\" without duplicating code for `list1` vs `list2`.",
    ],
    gotchas: [
      "The empty-list guards at the top aren't optional here: the swap logic and the inner comparison both assume two real lists to start with.",
      "Order inside the loop matters: splice (`prev_node.next = list2`) then swap. Swapping first would attach the wrong list.",
    ],
  },
  37: {
    id: 37,
    date: "2026-12-12",
    lcNumber: 143,
    tc: "O(n)",
    summary:
      "Given `L0 → L1 → … → Ln`, reorder it in place to `L0 → Ln → L1 → Ln-1 → L2 → …`: first, last, second, second-last, and so on. You may only relink nodes, not change values.",
    approach: [
      {
        label: "See the target as \"interleave the two halves\"",
        text: "The result weaves the front of the list with the back, alternating. If you had the first half in order and the second half reversed, you could just zip them together one node at a time. That reframe splits the problem into three clean phases: find the middle → reverse the second half → merge the two halves alternately.",
      },
      {
        label: "Phase 1: find the middle with slow/fast pointers",
        text: "Move `slow` one step and `fast` two steps. When `fast` reaches the end, `slow` sits at the middle. With `fast` starting at `head` and the condition `while fast and fast.next`, `slow` stops so the first half is always the longer one (for `[1,2,3,4]` it's `1,2,3`, leaving just `4`). That's fine: the extra first-half nodes are already in the right order at the end, and the merge leaves them attached.",
      },
      {
        label: "Phase 2: reverse the second half, after severing it",
        text: "Take `second = slow.next`, then cut the link with `slow.next = None` so the first half ends cleanly. Reverse `second` with the standard three-pointer reversal. The new head of the reversed half is `prev` (where the reverse loop lands), not the loop variable.",
      },
      {
        label: "Phase 3: merge the two halves alternately",
        text: "Now you have two separate lists: first half forward, second half reversed. Weave them: take a node from the first, splice in a node from the second, repeat. Loop while the second half still has nodes, because it's the shorter one. When it runs out, the leftover first-half nodes are already attached, and you stop cleanly.",
      },
      {
        label: "Complexity",
        text: "O(n) time: each phase is a linear pass. O(1) space: all relinking is in place, no extra structures.",
      },
    ],
    insight:
      "The core idea: the reorder is just a zip of the first half with the reversed second half. So find the midpoint, reverse the back, and interleave.",
    language: "python",
    code: `class Solution:
    def reorderList(self, head: ListNode | None) -> None:
        slow, fast = head, head
        while fast and fast.next:
            slow, fast = slow.next, fast.next.next

        second = slow.next
        slow.next, prev = None, None

        while second is not None:
            next_ = second.next
            second.next = prev
            prev = second
            second = next_

        head2, head1 = prev, head

        while head2:
            temp = head1.next
            head1.next = head2
            head1 = temp
            temp = head2.next
            head2.next = head1
            head2 = temp`,
    learned: [
      "Hard linked-list problems often decompose into a few standard sub-routines stacked together. This one is literally \"find middle\" + \"reverse list\" + \"merge two lists\": three patterns I'd already seen, combined.",
      "Sever the first half (`slow.next = None`) before reversing, or the old forward links survive and the merge creates a cycle. This was the subtle bug that silently broke it.",
      "After a reverse loop, the new head is `prev`: the loop variable ends on `None`. Grabbing the loop variable instead of `prev` is an easy mistake.",
      "Loop the merge on the shorter half (the reversed second half). It runs out first, and the leftover first-half nodes are already spliced in, so the uneven-length case terminates without dereferencing `None`.",
    ],
    gotchas: [
      "Slow/fast loop condition is `while fast and fast.next`: the `and` short-circuits so `fast.next` is only read when `fast` is valid, and it handles both odd and even lengths plus the single-node case (loop never runs).",
      "In the merge, the single-temp interleave works because the timing lines up: by the time `head2.next = head1` runs, `head1` already points at the correct next node. (Saving both next-pointers up front is a more obviously-correct alternative, but not required.)",
    ],
  },
  46: {
    id: 46,
    date: "2026-12-01",
    lcNumber: 226,
    tc: "O(n)",
    summary:
      "Given the root of a binary tree, invert it (mirror it left-to-right) and return the root. Example: `[4,2,7,1,3,6,9]` becomes `[4,7,2,9,6,3,1]`.",
    approach: [
      {
        label: "Strip away the intimidation",
        text: "\"Invert a tree\" sounds structural and complex, but it reduces to one tiny operation repeated everywhere: at each node, swap its left child with its right child. Do that at every single node, and the entire tree ends up mirrored.",
      },
      {
        label: "Why swapping at every node is enough",
        text: "When you swap a node's two children, you're also swapping the two entire subtrees hanging off them. So the mirror flips at every level automatically: you don't manually reverse anything deeper, you just keep applying the same local swap as you walk down.",
      },
      {
        label: "Recursion fits perfectly",
        text: "A tree is self-similar: each child is itself the root of a smaller tree. So \"invert the tree\" is: swap this node's children, then invert the left subtree, then invert the right subtree. Three lines.",
      },
      {
        label: "The base case",
        text: "Stop when you walk off the tree: a `None` node. There's nothing to swap, so just return. This also handles an empty tree for free.",
      },
      {
        label: "The pointer subtlety that actually matters",
        text: "The swap has to be on the node's own `.left` and `.right` attributes: `node.left, node.right = node.right, node.left`. This mutates the real node object, so the change sticks. Passing the two children into a helper and swapping them would only shuffle local variables and leave the tree untouched, because reassigning a parameter rebinds a local name, it doesn't rewrite the parent's pointers.",
      },
      {
        label: "Complexity",
        text: "O(n) time: every node is visited once. Space is O(h) for the recursion stack, where `h` is the tree height (O(log n) for a balanced tree, O(n) worst case for a degenerate one).",
      },
    ],
    insight:
      "The whole insight: inverting a tree is just \"swap every node's two children,\" and recursion lets one swap rule cascade through the entire structure.",
    language: "python",
    code: `class Solution:
    def invertTree(self, root: TreeNode | None) -> TreeNode | None:
        self.swapTheNodes(root)
        return root

    def swapTheNodes(self, node: TreeNode | None):
        if node is None:
            return

        node.left, node.right = node.right, node.left
        self.swapTheNodes(node.left)
        self.swapTheNodes(node.right)`,
    learned: [
      "To change a tree, you must mutate the node's attributes (`node.left = ...`), not reassign a parameter. In Python, a parameter is a local handle pointing at the real object; rebinding the handle (`node = ...`) is invisible to the caller, but reaching through it to edit the object (`node.left = ...`) changes the one shared object everyone sees. Swapping passed-in children would've quietly done nothing.",
      "`node.left, node.right = node.right, node.left` swaps in one line with no temp variable: Python evaluates the entire right side first, then assigns. Works even when a child is `None`.",
      "A helper method called from inside the class needs `self.`: the method lives on the object, and a bare name would only search local and global scope, raising `NameError`. (A nested function defined inside the method would be found by bare name instead, another valid way to structure this.)",
    ],
    gotchas: [
      "Guard on `node is None` (the node itself), not on its children. A node with only one child still needs swapping: requiring both children to exist would skip lopsided nodes and mirror the tree incorrectly.",
      "`node == None` works, but `node is None` is the idiomatic check for `None`.",
    ],
  },
  47: {
    id: 47,
    date: "2026-12-01",
    lcNumber: 104,
    tc: "O(n)",
    summary:
      "Given the root of a binary tree, return its maximum depth: the number of nodes on the longest path from the root down to the farthest leaf.",
    approach: [
      {
        label: "Think about depth recursively",
        text: "The depth of a tree is just 1 (for the root) plus the depth of its deeper subtree. If you knew how deep the left subtree goes and how deep the right subtree goes, the answer is `1 + the larger of those two`. That \"define it in terms of smaller versions of itself\" shape is a signal to recurse.",
      },
      {
        label: "The base case",
        text: "An empty tree (`None`) has depth 0: there are no nodes on any path. This is also what makes a missing child contribute nothing: a leaf's two `None` children both return 0, so the leaf itself reports `1 + max(0, 0) = 1`. Correct.",
      },
      {
        label: "The recursive step",
        text: "For any real node, ask each child how deep it goes, take the bigger of the two, and add 1 for the current node. The recursion drives all the way down to the leaves, and the depths bubble back up, each level adding 1 as it returns.",
      },
      {
        label: "Why max, not sum",
        text: "Depth is the longest single path, not the total node count. So at each node you keep only the deeper branch: the shorter one doesn't lengthen the longest root-to-leaf path.",
      },
      {
        label: "Complexity",
        text: "O(n) time: every node is visited once. Space is O(h) for the recursion stack, where `h` is the tree height: O(log n) for a balanced tree, O(n) worst case for a skewed one.",
      },
    ],
    insight:
      "The whole idea: a tree's depth is one more than its deepest subtree, and recursion lets that definition unfold itself down to the leaves and fold back up.",
    language: "python",
    code: `class Solution:
    def maxDepth(self, root: TreeNode | None) -> int:
        if root is None:
            return 0

        return max(self.maxDepth(root.left), self.maxDepth(root.right)) + 1`,
    learned: [
      "Many tree problems collapse to one line once you trust the recursion: define the answer for a node in terms of its children's answers, add a base case for `None`, and let it unfold. No manual traversal bookkeeping needed.",
      "`self.maxDepth(root.left)`: a method calling itself still needs `self.` and parentheses to actually invoke it. `self.maxDepth.root.left` would be attribute access (reading a `.root` that doesn't exist), not a call.",
      "The `+ 1` is the current node counting itself; `max(...)` picks the longer of the two downward paths. Together they say \"I add one level on top of my deepest child.\"",
    ],
    gotchas: [
      "Use `max`, not `+`, between the two subtree depths: summing would count total nodes, not the longest path.",
      "The `None → 0` base case does double duty: it ends the recursion and makes a one-sided node (only a left or only a right child) work automatically, since the missing side just returns 0.",
    ],
  },
  48: {
    id: 48,
    date: "2026-12-01",
    lcNumber: 543,
    tc: "O(n)",
    summary:
      "Return the diameter of a binary tree: the length (in edges) of the longest path between any two nodes. That path may or may not pass through the root.",
    approach: [
      {
        label: "Reframe \"longest path\" around a single node",
        text: "Any path in the tree has a highest point: the node where it bends from going up to going down. At that turning-point node, the path dives as deep as possible into the left subtree and as deep as possible into the right subtree. So the longest path through a given node is `leftHeight + rightHeight`.",
      },
      {
        label: "The diameter is the best such path over all nodes",
        text: "Since the answer might bend at any node (not necessarily the root), you compute `leftHeight + rightHeight` at every node and keep the maximum seen anywhere. That running maximum is the diameter.",
      },
      {
        label: "The two different quantities: the crux",
        text: "Each node deals with two separate numbers, and conflating them is the classic trap. What it returns to its parent is its height, `max(left, right) + 1`: the parent only needs to know how deep one straight path through this node goes, so it can extend its own path. What it contributes to the answer is `left + right`, the bent path peaking at this node. That's compared against the global max but never returned, because a bent path can't be extended upward by the parent.",
      },
      {
        label: "Sharing the max across all calls",
        text: "The best diameter must be remembered across every node's computation, so it lives in an instance variable (`self.max_diameter`) that every recursive call reads and updates. The recursion returns heights; the diameter accumulates on the side.",
      },
      {
        label: "Complexity",
        text: "O(n) time: each node visited once. Space O(h) for the recursion stack: O(log n) balanced, O(n) worst case.",
      },
    ],
    insight:
      "The core insight: recurse to compute heights, but at each node also check `left + right` as a diameter candidate. Return the height upward, record the bent path separately.",
    language: "python",
    code: `class Solution:
    def diameterOfBinaryTree(self, root: TreeNode | None) -> int:
        self.max_diameter = 0
        self.maxNodesUnder(root)
        return self.max_diameter

    def maxNodesUnder(self, root: TreeNode | None) -> int:
        if not root:
            return 0

        total_nodes_left = self.maxNodesUnder(root.left)
        total_nodes_right = self.maxNodesUnder(root.right)
        self.max_diameter = max(self.max_diameter, total_nodes_left + total_nodes_right)

        return max(total_nodes_left, total_nodes_right) + 1`,
    learned: [
      "A node has two jobs that must not be mixed: return its height (`max(left, right) + 1`) so the parent can extend a straight path, and record `left + right` as a diameter candidate that stays local. Returning the bent path by mistake is the signature bug of this problem.",
      "When a value must persist across every recursive call (a running max), an instance variable `self.max_diameter` works cleanly: it's an attribute on the shared object, so every call sees and updates the same value. No need to thread it through return values.",
      "The `left + right` of heights naturally comes out in edges, matching what the problem counts: the two child heights summed is exactly the number of edges on the path bending through the node.",
    ],
    gotchas: [
      "Return `max(left, right) + 1`, but update the max with `left + right`. Swapping which expression goes where silently produces wrong answers on many trees.",
      "`self.max_diameter` must be initialised before the recursion starts and read after it finishes: the recursive calls only ever mutate it as a side effect, and the actual return of `maxNodesUnder(root)` (the root's height) is discarded.",
    ],
  },
  49: {
    id: 49,
    date: "2026-12-23",
    lcNumber: 110,
    tc: "O(n)",
    summary:
      "Determine whether a binary tree is height-balanced: every node's left and right subtree heights differ by at most 1.",
    approach: [
      {
        label: "\"Balanced\" is a condition on every node, not just the root",
        text: "It's tempting to compare only the root's two subtree heights, but balance must hold at every node. A tree can look balanced at the top while a node deep inside is lopsided. So any solution has to verify the height-difference condition at all nodes.",
      },
      {
        label: "The naive version recomputes heights",
        text: "You could write a height function and, at every node, call it on both children and check the difference. But computing a node's height walks its whole subtree, and you'd do that at every node, so heights get recomputed over and over. That's O(n log n) even on a balanced tree, with an O(n²) upper bound.",
      },
      {
        label: "Derive the fix from a real question: \"how do I report the anomaly upward?\"",
        text: "Walk to the deepest node: it has no children, so both sides return height 0. Going back up, each node returns `max(left, right) + 1`. Now suppose at some node the two returned heights differ by more than 1: that's the moment of imbalance. The function's job was to return a height… so how does it also tell its caller \"I found a problem, abort\"? It needs a signal the caller can recognize.",
      },
      {
        label: "Pick a value a height can never be: a negative sentinel",
        text: "Heights are always ≥ 0, so -1 can never be a legitimate height. That makes it a perfect \"unbalanced found\" flag. The height function returns the real height normally, but returns -1 the instant it detects imbalance: either because a child already returned -1, or because this node's own two heights differ by more than 1.",
      },
      {
        label: "The signal climbs to the root",
        text: "Each caller first checks what its child returned. If it's -1, the caller immediately returns -1 too, without further work, so the anomaly propagates straight up the call chain. `isBalanced` just asks whether the root came back as -1.",
      },
      {
        label: "Complexity",
        text: "O(n) time: every node's height is computed exactly once. O(h) space for the recursion stack, where h is the tree height.",
      },
    ],
    insight:
      "The core idea: make one DFS compute every height and detect imbalance at the same time, by overloading the return value. A real height means \"fine so far,\" and -1 is the courier that carries \"unbalanced, stop\" up the recursion.",
    language: "python",
    code: `class Solution:
    def isBalanced(self, root: TreeNode | None) -> bool:
        if self.height(root) == -1:
            return False
        return True

    def height(self, root: TreeNode | None) -> int:
        if root is None:
            return 0

        left = self.height(root.left)
        if left == -1:
            return -1

        right = self.height(root.right)
        if right == -1:
            return -1

        if abs(left - right) > 1:
            return -1

        return max(left, right) + 1`,
    learned: [
      "A sentinel, a value the function could never legitimately return, lets one function carry two meanings in a single return value. Heights are always ≥ 0, so -1 safely means \"unbalanced,\" with no risk of being mistaken for a real height.",
      "This collapses two separate walks (compute height, then check balance) into one DFS that does both, turning repeated height work into O(n). Same \"return extra info up the recursion\" trick as Diameter: there it was a running max, here it's a -1 flag.",
      "Checking `if left == -1` before recursing into the right subtree is an early exit: once imbalance is known, you stop doing work and just propagate the signal upward.",
    ],
    gotchas: [
      "Balance must be checked at every node. Returning a verdict based only on the root's two subtree heights passes some trees that are actually unbalanced deeper down.",
      "The sentinel must be impossible as a real result. -1 works precisely because heights can't be negative; a value that could be a legitimate height would be indistinguishable from the signal.",
      "A fully skewed tree can be up to 5000 deep here, well past Python's default recursion limit of 1000. The recursion really goes that deep, because imbalance is only detected on the way back up. An extremely deep tree could hit `RecursionError`, fixable with `sys.setrecursionlimit` (or an iterative traversal) if an interviewer pushes on it.",
    ],
  },
  50: {
    id: 50,
    date: "2026-12-23",
    lcNumber: 100,
    tc: "O(n)",
    summary:
      "Given the roots of two binary trees `p` and `q`, decide whether they're identical: same structure and same values at every position.",
    approach: [
      {
        label: "\"Same tree\" is a recursive condition",
        text: "Two trees are identical if their roots match in value and their left subtrees are identical and their right subtrees are identical. That self-similar definition (the answer for a node depends on the answers for its children) is exactly what recursion expresses.",
      },
      {
        label: "The base case: both empty",
        text: "Walk to the bottom. If both nodes are `None` at the same spot, there's nothing to compare and nothing mismatched, so this pair is \"same\" → return `True`. This is what lets two trees agree all the way down to their empty leaves.",
      },
      {
        label: "Eliminate the one-sided case by only acting when both exist",
        text: "The tricky mismatch is when one node is `None` and the other isn't: that's a structural difference. Rather than test for it directly, the code only proceeds into comparison when both nodes are non-None. If exactly one is `None`, it falls through to the final `False`.",
      },
      {
        label: "When both exist, compare values then recurse",
        text: "If both nodes are present and their values are equal, the pair matches so far, so recurse into both children: left-with-left and right-with-right, joined by `and`. Both sides must come back identical for this node to be identical.",
      },
      {
        label: "One `return False` catches every failure",
        text: "Outside the \"both present and equal\" path, a single `return False` handles both failing cases at once: values differing, and one node being `None` while the other isn't. Any pair that doesn't explicitly prove itself \"same\" falls through to `False`.",
      },
      {
        label: "Complexity",
        text: "O(n) time: each pair of corresponding nodes is visited at most once (n is the smaller tree's size, since a structural mismatch stops early). O(h) space for the recursion stack.",
      },
    ],
    insight:
      "The core idea: two trees are the same when their roots match and both pairs of subtrees recursively match, with \"both empty\" as the agreeing base case and a single `False` sweeping up every structural or value mismatch.",
    language: "python",
    code: `class Solution:
    def isSameTree(self, p: TreeNode | None, q: TreeNode | None) -> bool:
        if p is None and q is None:
            return True

        if p is not None and q is not None:
            if p.val == q.val:
                return self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)

        return False`,
    learned: [
      "Tree-comparison problems recurse naturally: define \"same\" for a node in terms of its value plus \"same\" for both children, add a base case for empty, and let it unfold to the leaves.",
      "Handling the base cases by what you check rather than what you reject: the code only enters comparison when both nodes exist, so the one-None-one-present mismatch needs no explicit test. It simply isn't caught by any `True` path and falls through.",
      "A single trailing `return False` can absorb multiple distinct failure cases (unequal values and structural one-sided-None), keeping the logic compact.",
    ],
    gotchas: [
      "The `and` between the two recursive calls is essential: both subtrees must be identical. Either side returning `False` makes the whole node `False`, and short-circuits the other call.",
      "The \"both None → True\" base case is required. It's the agreeing case that terminates matching branches; without it, two `None`s would fall through to `False`, and even two identical trees would never return `True`.",
    ],
  },
  51: {
    id: 51,
    date: "2026-12-23",
    lcNumber: 572,
    tc: "O(m·n)",
    summary:
      "Given `root` and `subRoot`, return true if some subtree of `root` is identical (same structure and values) to `subRoot`. A tree counts as a subtree of itself.",
    approach: [
      {
        label: "Two separate jobs: search and compare",
        text: "The problem combines two questions. \"Is `subRoot` identical to the tree rooted at this specific node?\" is a compare. \"Does `subRoot` appear anywhere in `root`?\" is a search over every node as a possible starting point. Keeping these as two functions is the key to a clean solution.",
      },
      {
        label: "Reuse the Same Tree logic as the compare",
        text: "`areIdentical(a, b)` is exactly the Same Tree problem: both empty → identical; both present with equal values → recurse on left-with-left and right-with-right; anything else → not identical. It does a full exact-match from a given pair of nodes, and bails the instant structure or value diverges.",
      },
      {
        label: "The search walks every node of root",
        text: "`isSubtree` tries the current node as a candidate: if `areIdentical(root, subRoot)` is true, a match is found, return true. Otherwise it keeps searching deeper, recursing into the left and right children with `isSubtree` (not `areIdentical`).",
      },
      {
        label: "Why a failed compare must not stop the search",
        text: "A value match, or even a near-match, at the current node doesn't mean `subRoot` can't appear lower down. So when `areIdentical` returns false here, you don't give up; you fall through and search both subtrees. Only a genuine full match ends the search early (with `return True`).",
      },
      {
        label: "`or` for search, `and` for compare",
        text: "The two recursions use opposite combinators, and that's meaningful. Search uses `or`: a match in either subtree is enough. Compare uses `and`: every corresponding node must agree. Mixing these up is the classic bug.",
      },
      {
        label: "Complexity",
        text: "O(m·n) time worst case: for each of the m nodes in `root`, `areIdentical` may compare up to n nodes of `subRoot`. O(h) space for the recursion stack, where h is the height of `root`: up to O(m) for a skewed tree.",
      },
    ],
    insight:
      "The core idea: two interlocking recursions. `isSubtree` searches every node as a candidate (recursing into itself, joined by `or`), and at each candidate `areIdentical` runs a full exact-match check (recursing into itself, joined by `and`).",
    language: "python",
    code: `class Solution:
    def isSubtree(self, root: TreeNode | None, subRoot: TreeNode | None) -> bool:
        if root is None:
            return False

        if self.areIdentical(root, subRoot):
            return True

        return self.isSubtree(root.left, subRoot) or self.isSubtree(root.right, subRoot)

    def areIdentical(self, root1: TreeNode | None, root2: TreeNode | None) -> bool:
        if root1 is None and root2 is None:
            return True

        if root1 is not None and root2 is not None:
            if root1.val == root2.val:
                return self.areIdentical(root1.left, root2.left) and self.areIdentical(root1.right, root2.right)

        return False`,
    learned: [
      "Decompose a compound tree problem into a searcher and a comparer, each its own recursion. `isSubtree` (search) recurses with itself to descend; `areIdentical` (compare) recurses with itself to match. Having the searcher accidentally recurse with the comparer stops it from descending past the top of each subtree: the main bug here.",
      "A failed match at the current node must continue the search, not end it. Only a true full match returns early; a false one falls through to the children.",
      "\"Same subtree\" means equal structure and values between two independent trees: compared with `==` on values (and recursion on shape), never `is` on node objects. The trees are separate objects at different addresses; identity comparison would wrongly reject a real match. `is` is used only for the `None` checks.",
      "Search combines with `or` (a match anywhere suffices); compare combines with `and` (all nodes must agree).",
    ],
    gotchas: [
      "Recurse the children with `isSubtree`, not `areIdentical`. The former keeps searching deeper; the latter only checks for an exact match starting right at that child and gives up on divergence.",
      "The `root is None` base case returns `False` (an empty tree contains no subtree to match), while `areIdentical`'s both-None base returns `True` (two empty trees are identical). Same `None` check, opposite meaning, because one is searching and the other comparing.",
    ],
  },
  61: {
    id: 61,
    date: "2026-12-03",
    lcNumber: 703,
    tc: "O(n log k)",
    summary:
      "Design a class that tracks the kth largest element in a stream. `KthLargest(k, nums)` initializes it, and each `add(val)` inserts a new value and returns the kth largest seen so far.",
    approach: [
      {
        label: "The \"stream\" is the real challenge",
        text: "It's not a one-shot query: values keep arriving, and after each one you must immediately report the current kth largest. So you need a structure that stays ready between calls, not something you recompute from scratch each time.",
      },
      {
        label: "Keep only what matters: a size-k min-heap",
        text: "You never care about any element smaller than the kth largest. So hold exactly the k largest values at all times. Store them in a min-heap of size k, so the smallest of those k sits at the root. That root is, by definition, the kth largest overall: read it in O(1).",
      },
      {
        label: "Why a min-heap and not a max-heap",
        text: "It feels backwards to use a min-heap for \"largest,\" but that's the trick. The root being the minimum of the k biggest values is exactly the kth largest. A max-heap would put the overall maximum on top, which isn't what you're asked for and would make eviction awkward.",
      },
      {
        label: "Maintaining the heap as values arrive",
        text: "When a new value comes in, push it and, if the heap now exceeds size k, pop the smallest. The popped value is whatever is now too small to be in the top k. `heappushpop` does both in one operation once the heap is at size k. The root after that is the answer.",
      },
      {
        label: "The construction cost: keep it O(n log k), not O(n log n)",
        text: "Build the heap from the first k elements (O(k)), then `heappushpop` the rest one at a time (each O(log k)). This is better than heapifying all n and popping down to k, which would cost O(n log n). When k is small and the initial list is huge, that gap is real, so size-cap from the start rather than building big and trimming.",
      },
      {
        label: "Complexity",
        text: "Construction O(n log k); each `add` is O(log k); peeking the answer is O(1). Space O(k): only the k largest are ever stored.",
      },
    ],
    insight:
      "The core insight: to always know the kth largest, hold exactly the k largest in a min-heap; its root is the answer, and each new value either joins the club (evicting the smallest) or is discarded.",
    language: "python",
    code: `import heapq

class KthLargest:
    def __init__(self, k: int, nums: list[int]):
        self.heap = nums[0:k]
        self.k = k
        heapq.heapify(self.heap)
        for num in nums[k:]:
            heapq.heappushpop(self.heap, num)

    def add(self, val: int) -> int:
        if len(self.heap) < self.k:
            heapq.heappush(self.heap, val)
        else:
            heapq.heappushpop(self.heap, val)
        return self.heap[0]`,
    learned: [
      "A min-heap of size k is the standard tool for \"kth largest\": the root (`heap[0]`) is the smallest of the k largest, which is exactly the kth largest. The counterintuitive part (min-heap for a \"largest\" question) is the whole idiom worth memorizing.",
      "`heapq.heappushpop(heap, val)` pushes then pops the smallest in one step: perfect for maintaining a fixed-size heap, and cheaper than a separate push and pop.",
      "Construction order matters for complexity: heapify the first k (O(k)) and pushpop the rest (O(n log k)) beats heapify-all-then-pop-down (O(n log n)). Capping the heap at k from the start avoids wasted work when k ≪ n.",
      "`self.x` only exists inside methods: you can't declare `self.heap` at class-body level. And a `for` loop is a statement; `expr for x in it` is only legal inside brackets/parens that consume it, never bare.",
    ],
    gotchas: [
      "The `add` guard (`if len(self.heap) < self.k`) handles the case where the initial `nums` had fewer than k elements. Until the heap reaches size k you must `heappush` (grow it); `heappushpop` on an undersized heap would keep it undersized forever. Once at size k, `heappushpop` takes over.",
      "Read the answer from `heap[0]` (the root), never from the last index: a heap isn't sorted, only the root is guaranteed to be the minimum.",
    ],
  },
  62: {
    id: 62,
    date: "2026-12-03",
    lcNumber: 1046,
    tc: "O(n log n)",
    summary:
      "Each turn, smash the two heaviest stones. If equal, both are destroyed; if not, the lighter is destroyed and the heavier becomes `y - x`. Repeat until one or zero stones remain, and return the last weight (or 0 if none).",
    approach: [
      {
        label: "Spot the repeated-extreme pattern",
        text: "Every turn you need the two heaviest stones, and after smashing you sometimes push a new stone back in. So the \"heaviest\" keeps changing, and you need it again and again with insertions in between. That repeated \"grab the max, maybe insert\" loop is the signal for a heap, not a one-time sort.",
      },
      {
        label: "Why not just sort?",
        text: "Sorting gives you the order once, but the moment you push the smash result back, you'd have to insert it in order: O(n) per insertion, because a sorted array shifts everything. Across all turns that's O(n²). A heap gives both the extract-max and the re-insert in O(log n), keeping the whole game O(n log n).",
      },
      {
        label: "The max-heap via negation",
        text: "Python's `heapq` is a min-heap only: it always surfaces the smallest. To make it behave as a max-heap, store every weight negated. The most-negative value is the largest real weight, so it sits at the root. Pop two, and they're your two heaviest (as negatives).",
      },
      {
        label: "The smash",
        text: "Pop the two largest. If they differ, push the difference back (negated). If they're equal, the difference is 0 and nothing goes back in: both destroyed. The loop continues while more than one stone remains.",
      },
      {
        label: "Reading the result",
        text: "At the end, if a stone survives, its real weight is `-heap[0]` (negate the root back). If the heap is empty, return 0.",
      },
      {
        label: "Complexity",
        text: "O(n log n): O(n) to build the heap, then up to n smashes, each an O(log n) pop/push. Space O(n) for the heap.",
      },
    ],
    insight:
      "The game is \"repeatedly take the biggest two,\" which demands fast, repeated max-extraction with insertions: exactly what a heap is for. The negation trick turns Python's min-heap into the max-heap the problem needs.",
    language: "python",
    code: `import heapq

class Solution:
    def lastStoneWeight(self, stones: list[int]) -> int:
        heap = [-stone for stone in stones]
        heapq.heapify(heap)

        while len(heap) > 1:
            stone1 = heapq.heappop(heap)
            stone2 = heapq.heappop(heap)
            diff = abs(stone1 - stone2)
            if diff:
                heapq.heappush(heap, -diff)

        if heap:
            return -heap[0]
        return 0`,
    learned: [
      "Choosing heap vs sort comes down to one question: do you need the extreme element repeatedly, with insertions in between? Yes → heap (O(log n) per op). Just once → sort. Phrasing like \"each turn, take the heaviest\" is the heap tell.",
      "Python's `heapq` is min-only. For a max-heap, negate on the way in and on the way out: store `-weight`, and the largest real value is `-heap[0]`.",
      "Build a heap in O(n) with a comprehension plus `heapify`: `heap = [-s for s in stones]` then `heapq.heapify(heap)`, instead of n individual pushes at O(n log n). `heapify` works in place and returns `None`, so it can't be chained into an assignment (same as `list.sort()` vs `sorted()`); build the list first, then heapify it.",
      "With two negated values, their real difference is `abs(stone1 - stone2)`, not `abs(stone1 + stone2)`. Adding two negatives sums their magnitudes; subtracting gives the actual gap.",
    ],
    gotchas: [
      "The `if diff:` check doubles as the equal-stones case: when both weights match, the difference is 0, so nothing is pushed back and both are effectively destroyed. No special-casing needed.",
      "Return `-heap[0]`, not `heap[0]`: the stored values are negated, so the root must be flipped back to its real weight.",
    ],
  },
  68: {
    id: 68,
    date: "2026-12-25",
    lcNumber: 78,
    tc: "O(n·2ⁿ)",
    summary:
      "Given an array of unique integers, return all possible subsets (the power set). No duplicate subsets; any order.",
    approach: [
      {
        label: "A subset is one include/skip decision per element",
        text: "For each element you make a binary choice: put it in, or leave it out. With n elements that's 2ⁿ combinations of yes/no decisions, which is exactly the 2ⁿ subsets. So the problem is \"explore every combination of include/skip choices\": a decision tree with 2ⁿ leaves.",
      },
      {
        label: "Walk the array index by index, branching twice",
        text: "At index `i`, recurse two ways: once having included `nums[i]`, once having skipped it, then move to `i+1`. Each root-to-leaf path through this tree spells out one subset.",
      },
      {
        label: "Base case: a fully decided subset",
        text: "When `index == len(nums)`, you've made a choice for every element, so `current` is a complete subset. Record it and return.",
      },
      {
        label: "The append/pop discipline (the heart of backtracking)",
        text: "Use one shared `current` list. For the include branch: append the element, recurse, then pop it off. The pop undoes the include so the skip branch starts with `current` clean (without that element). Every level appends exactly once and pops exactly once, so each call leaves `current` exactly as it found it. That invariant is what keeps a single shared list correct across all branches.",
      },
      {
        label: "Copy when saving, not when branching",
        text: "`current` is one list that mutates constantly as the recursion appends and pops. If you stored the live list at the base case, every result entry would point at that same ever-changing object and end up identical (empty). So you save a snapshot, `current[:]`: a frozen independent copy, taken at the leaf.",
      },
      {
        label: "Complexity",
        text: "O(n · 2ⁿ) time: there are 2ⁿ subsets, and copying each into the result costs up to O(n). Space O(n) for the recursion depth and `current` (excluding the output).",
      },
    ],
    insight:
      "The core idea: each element is an include-or-skip branch, explored by a shared list that appends on the way down and pops on the way back up, recording a copied snapshot at every leaf.",
    language: "python",
    code: `class Solution:
    def subsets(self, nums: list[int]) -> list[list[int]]:
        result = []
        current = []
        self.generateSubsets(nums, 0, current, result)
        return result

    def generateSubsets(self, nums: list[int], index: int, current: list[int], result: list[list[int]]) -> None:
        if index == len(nums):
            result.append(current[:])
            return

        current.append(nums[index])
        self.generateSubsets(nums, index + 1, current, result)
        current.pop()

        self.generateSubsets(nums, index + 1, current, result)`,
    alternative: {
      label: "The bitmask trick",
      text: "Since each subset is an n-bit include/skip mask, you can loop `mask` from 0 to 2ⁿ − 1 and, for each, include `nums[i]` wherever bit `i` is set: an iterative, recursion-free way to enumerate the power set.",
      footer: "Elegant for small n (here n ≤ 10), but backtracking is the pattern that generalizes to combinations, permutations, and constrained variants.",
    },
    learned: [
      "Backtracking keeps one shared mutable list correct through an invariant: every call leaves `current` exactly as it found it. Each level's single append is matched by its own pop, so when control returns to any level, to a sibling branch or a parent, the list is restored. You never have to count pops manually; one append, one pop per level, and the balance holds by induction.",
      "The pop doesn't \"do the skip\": it undoes the include, which leaves `current` clean so the skip branch genuinely excludes the element. Cause (pop removes it) and effect (skip branch sees it gone) are distinct.",
      "You must copy at the base case (`current[:]`), never store the live list. The shared list keeps mutating as the recursion unwinds, so a stored reference would alias the same object and all results would collapse to identical (empty) lists. The snapshot freezes the subset at that leaf, independent of later changes.",
      "The copy happens deep at the leaves (base cases reached inside the recursive calls), while pops happen on the way back up at every level: two separate concerns. Pop keeps the list correct across branches; copy protects saved results from future mutation.",
    ],
    gotchas: [
      "`result.append(current)` (no copy) is the classic bug: it stores a reference to the mutating list, giving a result full of identical empties. `current[:]` (or `list(current)`) is required.",
      "The pop must sit between the include recursion and the skip recursion. Forgetting it leaks the included element into the skip branch, producing wrong subsets.",
    ],
  },
  69: {
    id: 69,
    date: "2026-12-27",
    lcNumber: 39,
    tc: "O(2^(n + target/m))",
    summary:
      "Given distinct positive integers `candidates` and a `target`, return every unique combination that adds up to `target`. You can use the same number as many times as you like.",
    approach: [
      {
        label: "Start with one small question",
        text: "Trying to picture all the combinations at once gets messy fast. So stand on one number and ask: do I take one more of this, or am I done with it? Every combination is just a series of answers to that question.",
      },
      {
        label: "Turn the two answers into two branches",
        text: "Take one more: add the number and stay on the same index, so it can be picked again. This is where the \"unlimited times\" rule lives. Done with it: move to the next index, carrying whatever you've already collected.",
      },
      {
        label: "Know when to stop going deeper",
        text: "After adding a number, check the sum. If it equals the target, save the combination. If it's still under, keep going. If it's over, don't go deeper, because every candidate is positive and adding more can't bring the sum back down.",
      },
      {
        label: "Going over doesn't end the search",
        text: "It only means this number doesn't fit. The next one still might, so in all three cases we undo the number and move to the next index.",
      },
      {
        label: "Undo everything you changed",
        text: "Taking a number changes two things, the list and the sum. Before moving on, `current.pop()` fixes the list and `summation - candidates[index]` fixes the sum.",
      },
      {
        label: "Why there are no duplicates",
        text: "We only ever move forward. Once we're done with 2, we never come back to it, so `[2,2,3]` gets built but `[2,3,2]` and `[3,2,2]` never do.",
      },
      {
        label: "Complexity",
        text: "With `n` candidates and `m = min(candidates)`, the recursion goes at most about `n + target / m` levels deep, since each level either takes a number or moves forward. Two branches per level gives a loose upper bound of O(2^(n + target / m)) calls. In practice it's far fewer, because we stop whenever the sum reaches or passes the target. Space is O(n + target / m) for the recursion, not counting the output.",
      },
    ],
    insight:
      "The core idea: stay on the same index to reuse a number, move forward to leave it behind for good. That one rule handles both the repetition and the duplicates.",
    language: "python",
    code: `class Solution:
    def combinationSum(self, candidates: list[int], target: int) -> list[list[int]]:
        result = []
        current = []

        self.makeCombination(candidates, result, current, target, 0, 0)

        return result

    def makeCombination(self, candidates: list[int], result: list[list[int]], current: list[int], target: int, index: int, summation: int) -> None:
        if index == len(candidates):
            return

        summation += candidates[index]
        current.append(candidates[index])

        if summation == target:
            result.append(current[:])
        elif summation < target:
            self.makeCombination(candidates, result, current, target, index, summation)

        current.pop()
        self.makeCombination(candidates, result, current, target, index + 1, summation - candidates[index])`,
    learned: [
      "This is Subsets with one change: the \"take\" branch stays on the same index instead of moving forward.",
      "I thought I needed a third branch for \"keep this number and move on\". I didn't. Going deeper and then skipping already does that, because each call only removes the copy it added.",
      "The skip branch does two jobs: it starts a new list when nothing has been kept, and extends the existing list when something has.",
    ],
    gotchas: [
      "Don't `return` as soon as you hit or pass the target. That exits before the skip branch runs. With `candidates = [8, 7]` and `target = 7`, 8 goes over, you return, and `[7]` is never found.",
      "Undo the sum as well as the list. If you pop the number but leave it in `summation`, the next branch starts from the wrong total.",
      "Save a copy with `current[:]`. `current` keeps changing, so saving the list itself leaves every entry in `result` pointing at the same list, which ends up empty.",
    ],
  },
  80: {
    id: 80,
    date: "2026-12-05",
    lcNumber: 200,
    tc: "O(m·n)",
    summary:
      "Given a 2D grid of `'1'`s (land) and `'0'`s (water), count the islands. An island is a group of land cells connected horizontally or vertically, surrounded by water.",
    approach: [
      {
        label: "See the grid as a graph",
        text: "Each land cell is a node, and two land cells are connected if they touch vertically or horizontally. An \"island\" is just a connected component: a clump of land all reachable from each other. So counting islands means counting connected components.",
      },
      {
        label: "No adjacency list needed",
        text: "In a grid, a cell's neighbours are implicit: always the four cells at (row±1, col) and (row, col±1). The coordinates already encode adjacency, so you compute neighbours with simple arithmetic instead of building an explicit graph. (Adjacency lists are for irregular graphs like road maps, not regular grids.)",
      },
      {
        label: "Scan, then flood-fill-and-sink",
        text: "Walk every cell. When you hit a `'1'` you haven't seen, that's the start of a new island: increment the count once. Then flood the entire island: from that cell, recurse into all four neighbours, sinking every connected land cell to `'0'` as you go. Once the flood finishes, that whole island is consumed, and you keep scanning for the next untouched `'1'`.",
      },
      {
        label: "Why the count is right",
        text: "You only increment once per island, at the first cell you touch. The flood fill then turns the rest of that island into water, so those cells are skipped by the main scan and never counted again. Each island contributes exactly one to the total.",
      },
      {
        label: "\"Sinking\" is the visited-marker",
        text: "Flipping each visited `'1'` to `'0'` doubles as marking it visited, so no separate visited set is needed. The recursion's base case rejects `'0'` cells, so a sunk cell is never re-entered, and the flood can't loop back on itself.",
      },
      {
        label: "Complexity",
        text: "O(m·n) time: every cell is visited at most once (the scan touches each, the flood sinks each). Space O(m·n) worst case for the recursion stack on a grid that's entirely land.",
      },
    ],
    insight:
      "The core reframe: counting islands is counting connected components, and a DFS flood fill that sinks each component as it's discovered counts each one exactly once.",
    language: "python",
    code: `class Solution:
    def numIslands(self, grid: list[list[str]]) -> int:
        self.total_islands = 0
        row_length, col_length = len(grid), len(grid[0])
        for row in range(row_length):
            for col in range(col_length):
                if grid[row][col] == "1":
                    self.total_islands += 1
                    grid[row][col] = "0"
                    self.getTotalIslands(grid, row-1, col, row_length, col_length)
                    self.getTotalIslands(grid, row+1, col, row_length, col_length)
                    self.getTotalIslands(grid, row, col-1, row_length, col_length)
                    self.getTotalIslands(grid, row, col+1, row_length, col_length)
        return self.total_islands

    def getTotalIslands(self, grid: list[list[str]], row: int, col: int, row_length: int, col_length: int) -> None:
        if row < 0 or row == row_length or col < 0 or col == col_length:
            return
        if grid[row][col] == "1":
            grid[row][col] = "0"
            self.getTotalIslands(grid, row-1, col, row_length, col_length)
            self.getTotalIslands(grid, row+1, col, row_length, col_length)
            self.getTotalIslands(grid, row, col-1, row_length, col_length)
            self.getTotalIslands(grid, row, col+1, row_length, col_length)
        return`,
    learned: [
      "A grid is a graph with implicit edges: neighbours are pure coordinate arithmetic, so you never build an adjacency list. Explicit graph structures are for irregular connections, not regular grids.",
      "Passing `grid` into each recursive call costs nothing: Python passes a reference, not a copy, so every call mutates the same shared grid. That shared mutation is exactly what makes the sinking (visited-marking) propagate across all calls.",
      "Watch the data type: this grid holds the strings `\"0\"` / `\"1\"`, not integers. Comparing against `1` or assigning `0` silently never matches, and you'd return 0 islands.",
    ],
    gotchas: [
      "Bounds check before indexing: `row == row_length` catches one-past-the-end, since `row_length` is a count and the last valid index is `row_length - 1`. Skip this and edge cells throw an index error.",
      "Sink the starting cell in the main loop before recursing, so the flood doesn't immediately bounce back into it.",
      "The recursion depth can reach the size of the largest island (worst case the whole grid), so a giant all-land grid stresses the call stack: a case where iterative BFS with a `deque` would be the safer alternative.",
    ],
  },
  81: {
    id: 81,
    date: "2026-12-05",
    lcNumber: 695,
    tc: "O(m·n)",
    summary:
      "Given a binary grid of `1`s (land) and `0`s (water), return the area (number of cells) of the largest island. Islands are connected 4-directionally. Return 0 if there are none.",
    approach: [
      {
        label: "Same graph reframe as Number of Islands",
        text: "Each land cell is a node, connected to its four neighbours. An island is a connected component. But this time you don't count components: you measure each one's size and keep the biggest.",
      },
      {
        label: "The shift: DFS that returns a count",
        text: "In Number of Islands, the flood fill returned nothing and you incremented a counter in the outer loop. Here, the flood fill returns the area of the island it explored. Each land cell contributes `1` (itself) plus the areas returned by its four neighbours. Water and out-of-bounds contribute `0`.",
      },
      {
        label: "How the area adds up",
        text: "When you land on a `1`, its island's area is `1 + (area reachable up) + (area reachable down) + (area reachable left) + (area reachable right)`. Each of those four recursive calls returns the land it can reach from that direction, and they all sum back up through the recursion to give the whole island's size.",
      },
      {
        label: "Take the max across all islands",
        text: "The outer loop tries every cell as a potential starting point. Most calls return 0 (water or already-sunk land). Each time you start on fresh land, the call returns that whole island's area, and you keep the maximum seen.",
      },
      {
        label: "Sinking still does double duty",
        text: "Flip each visited `1` to `0` before recursing. This marks it visited (so it's not counted twice) and, critically, prevents infinite recursion, since two adjacent land cells would otherwise call into each other forever.",
      },
      {
        label: "Complexity",
        text: "O(m·n) time: each cell is visited at most once across all flood fills. Space O(m·n) worst case for the recursion stack on an all-land grid.",
      },
    ],
    insight:
      "The core idea: it's the same connected-component flood fill, but the recursion returns a size instead of marking-and-counting. Each cell reports `1 + its neighbours' contributions`, and the outer scan keeps the largest island's total.",
    language: "python",
    code: `class Solution:
    def maxAreaOfIsland(self, grid: list[list[int]]) -> int:
        row_length = len(grid)
        col_length = len(grid[0])
        max_area = 0

        for row in range(row_length):
            for col in range(col_length):
                max_area = max(max_area, self.getIslandArea(grid, row, col, row_length, col_length))

        return max_area

    def getIslandArea(self, grid: list[list[int]], row: int, col: int, row_length: int, col_length: int) -> int:
        if row < 0 or row == row_length or col < 0 or col == col_length:
            return 0

        if grid[row][col]:
            grid[row][col] = 0
            return (self.getIslandArea(grid, row - 1, col, row_length, col_length) +
            self.getIslandArea(grid, row + 1, col, row_length, col_length) +
            self.getIslandArea(grid, row, col - 1, row_length, col_length) +
            self.getIslandArea(grid, row, col + 1, row_length, col_length) + 1)

        return 0`,
    learned: [
      "The \"size of a connected component\" pattern is a DFS that returns a count: each node returns `1 + sum of its children's returns`, with the base case (out of bounds / water) returning `0`. Contrast with \"count of components,\" where the DFS returns nothing and you tally in the outer loop.",
      "This grid holds ints (`0` / `1`), not strings, so `if grid[row][col]` works as a truthiness check (`1` is truthy, `0` is falsy). Number of Islands used `\"1\"` strings and needed explicit comparison.",
      "Sinking (`grid[row][col] = 0`) before recursing is mandatory, not optional: without it, adjacent land cells recurse into each other endlessly. It's both the visited-marker and the loop-breaker.",
    ],
    gotchas: [
      "A multi-line arithmetic expression needs wrapping parentheses: `return ( a + b + c )` across lines works, but a bare newline after a `+` is a syntax error. Inside `( )`, Python ignores line breaks until the matching close.",
      "Bounds check before indexing, using `row == row_length` for the one-past-the-end case, same as the islands-count problem.",
    ],
  },
  82: {
    id: 82,
    date: "2026-12-05",
    lcNumber: 133,
    tc: "O(V + E)",
    summary:
      "Given a reference to a node in a connected undirected graph, return a deep copy. Every node has a `val` and a list of `neighbors`. The clone must be entirely new nodes: no references back to the originals.",
    approach: [
      {
        label: "What \"deep copy\" demands",
        text: "You can't reuse a single original node. For every original, you create a brand-new node with the same `val`, and its `neighbors` list must point to the new copies of those neighbors, never the originals. Rebuilding that web of connections, with new nodes throughout, is the whole task.",
      },
      {
        label: "The two intertwined problems",
        text: "As you walk the graph cloning nodes, (a) it's cyclic: node 1 points to node 2 which points back to node 1, so a naive traversal loops forever; and (b) when wiring a clone's neighbors, you need the cloned versions, some of which may not exist yet.",
      },
      {
        label: "One hashmap solves both",
        text: "Keep a dict mapping original node → its clone. This does double duty. Before cloning a node, check the map: if it's there, return the existing clone (this both stops cycles and avoids duplicate clones). And it's how a neighbor list gets wired to new nodes: you look up each neighbor's clone in the map.",
      },
      {
        label: "The ordering that breaks the cycle: register before recursing",
        text: "When you create a clone, record it in the map immediately, before processing its neighbors. Then, when a neighbor's recursion circles back to this node, the clone already exists in the map and gets returned at once. Clone-the-neighbors-first would recurse forever, because the node wouldn't be registered when its neighbor came looking.",
      },
      {
        label: "One uniform recursion",
        text: "`deepCloneGraph(node)` does the same thing for every node: check map → make clone → register → clone each neighbor (recursively) → return. The given node isn't special: the top-level call on it returns the root of the cloned graph automatically.",
      },
      {
        label: "Complexity",
        text: "O(V + E) time: each node is cloned once and each edge walked once. Space O(V) for the map plus the recursion stack.",
      },
    ],
    insight:
      "The core idea: a DFS that clones each node once, backed by an original → clone map that prevents cycles and lets neighbor lists point at the new nodes. The trick is registering each clone before recursing into its neighbors.",
    language: "python",
    code: `from typing import Optional

class Solution:
    def cloneGraph(self, node: Optional['Node']) -> Optional['Node']:
        if node is None:
            return None
        cloned_nodes = dict()
        return self.deepCloneGraph(node, cloned_nodes)

    def deepCloneGraph(self, node: Node, cloned_nodes: dict) -> Node:
        if node in cloned_nodes:
            return cloned_nodes[node]

        clone_node = Node(node.val)
        cloned_nodes[node] = clone_node

        for neighbor in node.neighbors:
            clone_node.neighbors.append(self.deepCloneGraph(neighbor, cloned_nodes))

        return clone_node`,
    learned: [
      "An original → clone hashmap is the standard tool for cloning cyclic structures. It serves as both the \"visited\" marker (return the existing clone instead of re-cloning) and the lookup that wires new neighbor lists to new nodes.",
      "The ordering is everything: register the clone in the map before recursing into neighbors. Register-first is what lets a cycle resolve: the node is already in the map when its neighbor recurses back to it. Clone-neighbors-first loops forever.",
      "The map is created once in `cloneGraph` and passed by reference to every recursive call, so all calls mutate the same shared dict. That shared mutation (`cloned_nodes[node] = clone_node`) is what makes a registration in one call visible to every other call.",
      "Keying by the node object (rather than its `val`) is the robust habit: it works even when values aren't unique. Python node objects are hashable, so they can be dict keys directly.",
    ],
    gotchas: [
      "When the node is already in the map, return `cloned_nodes[node]`, the existing clone, not `None`. Returning `None` would wire neighbors to nothing and silently corrupt the graph.",
      "Guard `node is None` at the very top for the empty-graph case; otherwise you'd try to build a root from nothing.",
    ],
  },
  84: {
    id: 84,
    date: "2026-12-19",
    lcNumber: 994,
    tc: "O(m·n)",
    summary:
      "A grid has empty cells (0), fresh oranges (1), and rotten ones (2). Each minute, every fresh orange adjacent (4-directionally) to a rotten one rots. Return the minutes until no fresh orange remains, or -1 if some can never rot.",
    approach: [
      {
        label: "\"Spreads to all neighbors each minute, simultaneously\" is multi-source BFS",
        text: "Rot doesn't spread from one source: every rotten orange rots its neighbors at the same time. So this is BFS starting from all rotten oranges at once. And because we want minutes (shortest spread time), it must be BFS, not DFS. BFS expands in concentric rings, so each orange rots at exactly its shortest distance from any rotten source, which is the minute it turns.",
      },
      {
        label: "Seed the queue with every rotten orange, and count the fresh ones",
        text: "Scan the grid once. Push all initially-rotten oranges into the queue (they all start spreading at minute 0 together), and tally the fresh oranges so you can later tell whether any survive.",
      },
      {
        label: "Process level by level: each level is one minute",
        text: "The crucial trick is to process the queue one full level at a time. Snapshot `len(queue)` before the inner loop, then process exactly that many oranges: those are all the oranges that rotted at the current minute. Any neighbors they rot get pushed and belong to the next minute. After finishing a level, increment `time`.",
      },
      {
        label: "Rot and mark in one step",
        text: "When a rotten orange finds a fresh neighbor, set it to 2 and push it. Setting it to 2 immediately is the visited-marker: the `== 1` guard means no cell is ever rotted or pushed twice, even if two rotten oranges touch the same fresh one in the same minute.",
      },
      {
        label: "The impossible case and the two edge guards",
        text: "Decrement the fresh count each time you rot one. At the end, if any fresh remain (walled off, unreachable), return -1. Two guards matter: return 0 upfront if there were no fresh oranges to begin with, and guard the BFS loop with `fresh_oranges > 0` so the final drain round, where the queue empties but nothing new rots, doesn't over-count the time by one.",
      },
      {
        label: "Complexity",
        text: "O(m·n) time: each cell is enqueued and processed at most once. O(m·n) space for the queue in the worst case (grid full of rotten oranges).",
      },
    ],
    insight:
      "The core idea: BFS outward from all rotten oranges at once, counting one minute per level, marking rotted cells immediately, and checking at the end whether every fresh orange was reached.",
    language: "python",
    code: `from collections import deque

class Solution:
    def rotTheNeighbors(self, pair: tuple[int, int], grid: list[list[int]], rows: int, cols: int, queue: deque, fresh_oranges: int) -> int:
        x, y = pair
        row_col_pairs = [(0, -1), (0, 1), (-1, 0), (1, 0)]

        for row, col in row_col_pairs:
            if row+x < 0 or row+x >= rows or col+y < 0 or col+y >= cols:
                continue
            elif grid[row+x][col+y] == 1:
                grid[row+x][col+y] = 2
                queue.append((row+x, col+y))
                fresh_oranges -= 1

        return fresh_oranges

    def orangesRotting(self, grid: list[list[int]]) -> int:
        queue = deque()
        fresh_oranges, time = 0, 0
        rows, cols = len(grid), len(grid[0])

        for row in range(rows):
            for col in range(cols):
                if grid[row][col] == 1:
                    fresh_oranges += 1
                elif grid[row][col] == 2:
                    queue.append((row, col))

        if fresh_oranges == 0:
            return 0

        while queue and fresh_oranges > 0:
            for index in range(len(queue)):
                fresh_oranges = self.rotTheNeighbors(queue.popleft(), grid, rows, cols, queue, fresh_oranges)
            time += 1

        return time if fresh_oranges == 0 else -1`,
    learned: [
      "\"Shortest time for something to spread\" is BFS, never DFS. BFS reaches each cell by its shortest distance from a source, which is the minute it rots. DFS could reach a cell by a longer path first and record the wrong time.",
      "Multi-source BFS: seed the queue with all starting points up front, then process level by level. Each level drained is one unit of time. Snapshot `len(queue)` before the level loop so the current minute's oranges don't blend with the next minute's.",
      "Marking a cell the instant you rot it (`grid[row+x][col+y] = 2`) is what stops double-processing: the `== 1` guard then blocks any re-push, even when two rotten oranges share a fresh neighbour in the same minute. Any value other than 1 would block the re-push; what matters is marking immediately.",
      "The grid is passed into the helper and mutated in place: one shared object, so the rotting propagates across calls without returning the grid. The `fresh_oranges` int, being immutable, is returned and reassigned.",
    ],
    gotchas: [
      "Guard the loop with `fresh_oranges > 0`, not just `while queue`. Otherwise the final round, where the queue drains but nothing rots, adds a phantom extra minute.",
      "The final return is `time if fresh_oranges == 0 else -1`. Writing `time if fresh_oranges else -1` (bare truthiness) inverts it: a non-zero count means leftovers, which means failure. When zero is the success state, make the `== 0` explicit.",
      "Bounds use `>= rows` / `>= cols` (count, not last index), and a grid with no fresh oranges returns 0 before the loop.",
    ],
  },
  85: {
    id: 85,
    date: "2026-12-20",
    lcNumber: 417,
    tc: "O(m·n)",
    summary:
      "An m x n grid of heights borders the Pacific (top + left edges) and Atlantic (bottom + right edges). Water flows from a cell to a neighbor if the neighbor's height is ≤ the current. Return every cell from which water can reach both oceans.",
    approach: [
      {
        label: "The brute-force trap",
        text: "The natural first idea is \"from each cell, can water reach an ocean?\" But that runs a search from all m·n cells, each potentially crossing the whole grid, heading toward O((m·n)²). The reframe below avoids it entirely.",
      },
      {
        label: "Flip the question: flood from the oceans, not toward them",
        text: "Instead of asking \"can water leave this cell and reach an ocean?\", ask \"which cells can drain into this ocean?\" Start at the ocean's border cells (which trivially touch it) and flood inland, marking every cell that can send water to that ocean. Do this once per ocean.",
      },
      {
        label: "Reverse the flow condition",
        text: "Forward, water flows from cur to a neighbor if the neighbor is lower or equal. Going backward from the ocean, you step from cur to a neighbor only if that neighbor is higher or equal, because water could flow from that higher neighbor down into cur, which already reaches the ocean. So the inland flood climbs uphill-or-level.",
      },
      {
        label: "Two independent floods, then intersect",
        text: "Flood inland from the Pacific border → the set of all cells draining to the Pacific. Flood inland from the Atlantic border → all cells draining to the Atlantic. Neither flood knows about the other ocean. A cell in both sets drains to both: that's the answer, via set intersection.",
      },
      {
        label: "The set is visited-marker and result in one",
        text: "Each flood marks a cell the moment it arrives (add to the set), and refuses to re-enter a cell already in the set. That same set is then intersected at the end. One structure, both jobs.",
      },
      {
        label: "Complexity",
        text: "O(m·n) time: each ocean's flood visits every cell at most once, and there are two floods. O(m·n) space for the two sets and the recursion stack.",
      },
    ],
    insight:
      "The core idea: reverse the problem. Flood inland from each ocean's shore (moving to higher-or-equal neighbors), giving two \"can reach this ocean\" sets, and return their intersection.",
    language: "python",
    code: `class Solution:
    def pacificAtlantic(self, heights: list[list[int]]) -> list[list[int]]:
        rows = len(heights)
        cols = len(heights[0])
        pacific_dfs = set()
        atlantic_dfs = set()

        for row in range(rows):
            self.dfs(heights, row, 0, pacific_dfs, rows, cols)
        for row in range(rows):
            self.dfs(heights, row, cols - 1, atlantic_dfs, rows, cols)
        for col in range(cols):
            self.dfs(heights, 0, col, pacific_dfs, rows, cols)
        for col in range(cols):
            self.dfs(heights, rows - 1, col, atlantic_dfs, rows, cols)

        return [[r, c] for r, c in pacific_dfs & atlantic_dfs]

    def dfs(self, heights: list[list[int]], row: int, col: int, ocean_set: set, rows: int, cols: int) -> None:
        ocean_set.add((row, col))

        for r, c in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = row + r, col + c
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in ocean_set and heights[nr][nc] >= heights[row][col]:
                self.dfs(heights, nr, nc, ocean_set, rows, cols)`,
    learned: [
      "Reverse the search when \"from every source to a destination\" is expensive. Flooding outward from the destinations (the oceans) and intersecting is O(m·n) total, versus O((m·n)²) for per-cell searches. Recognising when to run the graph backward is the key insight.",
      "The backward flood uses the reversed condition: move to a neighbour that's `>=` the current height, because that higher neighbour's water drains down into a cell already known to reach the ocean.",
      "In a flood DFS, mark the current cell on entry, then loop neighbours with one combined guard: in-bounds and not-visited and condition. Without the not-visited check, two equal-height neighbours keep recursing into each other forever, since `>=` lets the flood step both ways between them.",
      "`0 <= nr < rows` (chained comparison) bounds-checks both directions cleanly. A one-sided `nr < rows` would let -1 through, and Python would silently wrap it to the last row via negative indexing.",
      "A set of `(r, c)` tuples serves as both the visited-marker during the flood and the container for the final Pacific & Atlantic intersection.",
    ],
    gotchas: [
      "The flood climbs uphill (`>=`), not downhill. Reversing the natural flow direction is the whole trick, and getting it backward gives the wrong set.",
      "`pacific_dfs & atlantic_dfs` is set intersection (the `&` operator), not `and`. `a and b` returns `b` whenever `a` is non-empty, so you'd silently get the whole Atlantic set: a wrong answer with no error.",
      "Cells are stored as tuples (hashable, set-compatible) and converted to `[r, c]` lists at the end to match the required output format.",
    ],
  },
  99: {
    id: 99,
    date: "2026-12-24",
    lcNumber: 70,
    tc: "O(n)",
    summary:
      "You climb a staircase of `n` steps, taking either 1 or 2 steps at a time. Count the distinct ways to reach the top.",
    approach: [
      {
        label: "Don't enumerate: classify by the last move",
        text: "Trying to list every sequence (`1+1+2`, `2+1+1`, …) spirals fast. Instead, ask one question about every path to step `n`: what was the final move that landed me here? It's either a 1-step or a 2-step; there's no third option. That single question splits all paths into exactly two groups.",
      },
      {
        label: "Each group is a smaller version of the same problem",
        text: "If the last move was a 1-step, I was on step `n−1` just before, and the ways to have reached `n−1` is `ways(n−1)`. If the last move was a 2-step, I was on step `n−2`, giving `ways(n−2)`. The two groups don't overlap (a final move is one specific size) and together cover every path, so you add them: `ways(n) = ways(n−1) + ways(n−2)`.",
      },
      {
        label: "The base cases are the two seeds",
        text: "`ways(1) = 1` (one way: a single step) and `ways(2) = 2` (either `1+1` or `2`). These can't be broken down further; everything else is computed from them.",
      },
      {
        label: "It's Fibonacci: build bottom-up",
        text: "The recurrence is exactly Fibonacci's rule. Writing it as plain recursion (`climb(n-1) + climb(n-2)`) recomputes the same subproblems exponentially: O(2ⁿ). Dynamic programming fixes that: start from the two seeds and build upward, computing each value once. `1, 2, 3, 5, 8, 13, 21, …`, each term the sum of the two before it.",
      },
      {
        label: "Only the last two values matter: roll them",
        text: "To compute any step, you only need the previous two counts, never anything older. So instead of a full array, carry two variables and slide them forward each iteration: O(1) space.",
      },
      {
        label: "Complexity",
        text: "O(n) time: one pass building up to `n`. O(1) space: two rolling variables, no array.",
      },
    ],
    insight:
      "The core idea: classify every path by its last move (1-step or 2-step), which forces you onto step `n−1` or `n−2` just before: the same problem, smaller. Add the two, seed with `ways(1)` and `ways(2)`, and build up with two rolling variables.",
    language: "python",
    code: `class Solution:
    def climbStairs(self, n: int) -> int:
        if n < 4:
            return n

        prev1 = 2
        prev2 = 1

        for _ in range(3, n + 1):
            curr = prev1 + prev2
            prev2 = prev1
            prev1 = curr

        return prev1`,
    learned: [
      "The central DP move: classify by the last decision. The final move being a 1-step or 2-step partitions all paths into two non-overlapping groups that together cover everything, so the count is their sum, and each group is the same problem one or two steps smaller.",
      "Plain recursion on this recurrence is O(2ⁿ) because it re-derives the same subproblems repeatedly. Building bottom-up from the base cases computes each value exactly once: that's what makes it DP, not just recursion.",
      "When a recurrence only reaches back a fixed distance (here, 2), you don't need a table: two rolling variables suffice, dropping space to O(1). Same single-variable-tracking idea as Best Time to Buy and Sell Stock.",
      "The sequence is Fibonacci: `1, 2, 3, 5, 8, 13, …`, each term the exact sum of the previous two.",
    ],
    gotchas: [
      "`if n < 4: return n` returns the right answers for n = 1, 2, 3, and genuinely so, since `ways(3) = ways(1) + ways(2) = 3`. (The stricter base `n <= 2` is the \"pure\" two-seed form and lets the loop compute `ways(3)` through the recurrence; both are correct here.)",
      "The sliding order matters: compute `curr` first, then shift `prev2 = prev1` and `prev1 = curr`. Overwriting `prev1` before reading it into `prev2` would corrupt the window.",
    ],
  },
  100: {
    id: 100,
    date: "2026-12-26",
    lcNumber: 746,
    tc: "O(n)",
    summary:
      "Each step `i` has a cost `cost[i]`, paid when you climb off it. You climb 1 or 2 steps at a time, starting from index 0 or index 1. Return the minimum cost to reach the top (index `len(cost)`, just past the last step).",
    approach: [
      {
        label: "Why not greedy",
        text: "The tempting move is \"at each step, take the cheaper of the next two.\" But greedy isn't safe here: a locally-cheaper step can commit you to a path whose total is worse, and one-move look-ahead can't see that. Greedy works only for problems where a local optimum provably forces a global one; this isn't one, because an early cheap choice can forfeit a cheaper overall route. You need an approach that's provably optimal on every input, not one that happens to pass the examples.",
      },
      {
        label: "The DP reframe: think backward",
        text: "Define `reach(i)` = the minimum total cost to be standing on step `i`. To land on `i`, you could only have come from step `i-1` (a 1-step) or step `i-2` (a 2-step): those are the sole ways to arrive.",
      },
      {
        label: "Cost of each arrival",
        text: "You pay a step's cost when you climb off it. So coming from `i-1` costs `reach(i-1) + cost[i-1]`: what you'd already spent to reach `i-1`, plus the toll to leave it. Coming from `i-2` costs `reach(i-2) + cost[i-2]`. The minimum of the two is `reach(i)`: `reach(i) = min(reach(i-1) + cost[i-1], reach(i-2) + cost[i-2])`.",
      },
      {
        label: "Why this beats greedy: the values are cumulative optimums",
        text: "`reach(i-1)` and `reach(i-2)` aren't raw step prices; they're the cheapest total cost to have gotten that far, with the entire optimal history baked in. So taking the min compares two complete best-paths-so-far, each extended by one climb: a globally-correct decision, not a blind local one. Optimal sub-answers combine into an optimal whole, the property greedy lacked.",
      },
      {
        label: "Base cases and the answer",
        text: "`reach(0) = reach(1) = 0`: you may start at index 0 or 1 for free (you only pay to climb off a step). The answer is `reach(n)` where `n = len(cost)`: the top, which has no cost of its own. Since the recurrence reaches back only 2, two rolling variables replace a full array → O(1) space.",
      },
      {
        label: "Complexity",
        text: "O(n) time: one pass. O(1) space: two rolling variables, no array.",
      },
    ],
    insight:
      "The core idea: `reach(i)` is the cheaper of its two possible arrivals, each being \"cumulative best cost to the predecessor\" plus \"the toll to leave it\", built bottom-up so every choice rests on already-optimal subproblems.",
    language: "python",
    code: `class Solution:
    def minCostClimbingStairs(self, cost: list[int]) -> int:
        prev2 = 0
        prev1 = 0

        for i in range(2, len(cost) + 1):
            curr = min(prev1 + cost[i - 1], prev2 + cost[i - 2])
            prev2 = prev1
            prev1 = curr

        return prev1`,
    learned: [
      "Greedy vs DP: greedy commits to the locally-cheapest move with no proof it's globally optimal; here an early cheap step can lock you into an expensive path. DP evaluates the true minimum over all routes by building on already-optimal subproblems: correct on every input, which \"passes the examples\" never guarantees.",
      "`prev1` and `prev2` are cumulative minimum costs to reach the two preceding steps (the whole bill so far for the cheapest route there), not the individual step prices. That cumulative nature is exactly why taking the min is a globally-correct decision rather than a greedy local one.",
      "The pairing matters: `prev1` (reach of one-behind) goes with `cost[i-1]` (the toll to leave one-behind); `prev2` with `cost[i-2]`. Each route is \"what I'd spent to reach that predecessor\" + \"the cost of stepping off it.\"",
      "Count → sum, optimize → min/max: in Climbing Stairs you summed the two ways because you counted paths; here you take the min because you minimize cost. Same two-back recurrence, different combiner: that's the DP tell for \"how many\" vs \"best.\"",
    ],
    gotchas: [
      "The loop runs to `len(cost)` inclusive (`range(2, len(cost) + 1)`) because the answer is `reach(n)`, the top, one past the last step. Stopping at `len(cost) - 1` would return the cost to reach the last step, not the top.",
      "`reach(i)` uses `cost[i-1]` and `cost[i-2]`, never `cost[i]`: the reach index and the cost index are offset by one, because the cost is for the step you leave, not the one you land on. When `i == n`, there's no `cost[n]`, and the formula correctly only touches `cost[n-1]` and `cost[n-2]`.",
      "Both base values start at 0: starting at index 0 or 1 is free; you don't pay until you climb off.",
    ],
  },
  122: {
    id: 122,
    date: "2026-12-24",
    lcNumber: 53,
    tc: "O(n)",
    summary:
      "Given an integer array `nums` (negatives allowed), find the contiguous subarray with the largest sum and return that sum.",
    approach: [
      {
        label: "Why the classic sliding window doesn't fit",
        text: "Shrinking a window one step at a time needs a monotonic rule: once a window is invalid, every bigger window containing it stays invalid. Negatives break that here. Extending `[4]` with `-1` lowers the sum, but extending further with `2, 1` raises it to 6. Dropping from the left can raise or lower the sum. So there's no rule for when to nudge the left pointer forward.",
      },
      {
        label: "But there is a rule for jumping it",
        text: "Keep a running sum of the current stretch. The moment that sum goes negative, the stretch can only drag down whatever comes after it: any subarray starting after it is strictly better without it. So throw the whole stretch away (reset the sum to 0) and start fresh from the next element. The left edge never shuffles forward step by step; it only ever jumps.",
      },
      {
        label: "Why nothing in the dropped stretch is worth saving",
        text: "Could some tail end of the dropped stretch still be positive? No. Any suffix = total − prefix. The total is negative (that's why we reset), and every prefix is ≥ 0 (otherwise we'd have reset earlier). So every suffix is negative too. The reset also always happens because of the number just added, since the sum was ≥ 0 before it: \"start after the culprit\" and \"start at the next element\" are the same spot.",
      },
      {
        label: "A negative number inside the window isn't dead weight by itself",
        text: "In `[4, -1, 2, 1]`, the `-1` stays, because the running sum is still positive (4 − 1 = 3). That prefix adds +3 to whatever follows. A stretch becomes useless only when its whole sum goes below zero, not the moment you see a negative value.",
      },
      {
        label: "Track the best as you go, and handle all-negatives",
        text: "Update the answer with the running sum at every step, before any reset. Start the answer at `nums[0]`, not 0: on `[-3, -1]` the answer is -1, and starting at 0 would wrongly return 0, a sum no subarray actually has.",
      },
      {
        label: "Complexity",
        text: "O(n) time: one pass. O(1) space: two variables.",
      },
    ],
    insight:
      "The core idea (Kadane's algorithm): carry a running sum, record the best at every step, and reset the sum to 0 the moment it goes negative, because a negative prefix can only hurt what comes after it.",
    language: "python",
    code: `class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        ans = nums[0]
        sum_array = 0

        for num in nums:
            sum_array += num
            ans = max(ans, sum_array)
            if sum_array < 0:
                sum_array = 0

        return ans`,
    learned: [
      "Before reaching for a shrinking sliding window, check monotonicity: does breaking the rule stay broken as the window grows? Positive-only sums and count rules (no repeats, at most k changes) pass that test. Sums with negatives fail it.",
      "Kadane's is a window whose left edge only jumps, never creeps: the reset is the jump. It's greedy at each step: keep the stretch while it helps, drop it the instant it can only hurt.",
      "The suffix argument (suffix = total − prefix, negative minus non-negative) is the proof that resetting loses nothing. Worth being able to say out loud in an interview, not just code.",
      "When negatives break the window and you need to count subarrays with an exact sum instead, the tool is prefix sums + a hashmap (Subarray Sum Equals K), not Kadane's.",
    ],
    gotchas: [
      "Start `ans` at `nums[0]`, not 0. An all-negative array like `[-3, -1]` must return -1; starting at 0 returns a sum no subarray has.",
      "Update `ans` before resetting `sum_array`. Reset first and an all-negative array never records its best single element.",
      "`nums[0]` gets looked at twice (to start `ans`, and again in the loop). Harmless: `max` just compares it with itself.",
    ],
  },
  136: {
    id: 136,
    date: "2026-12-24",
    lcNumber: 48,
    tc: "O(n²)",
    summary:
      "Rotate an `n x n` matrix 90° clockwise, in place: you may not allocate a second matrix.",
    approach: [
      {
        label: "The in-place constraint rules out the obvious move",
        text: "The natural idea is to build a new matrix and drop each element into its rotated position. But a second matrix is banned, so you must transform the existing one using only swaps within it.",
      },
      {
        label: "The trick: a 90° clockwise rotation = transpose, then reverse each row",
        text: "Two simpler mirror operations compose into the rotation, and both can be done in place. Seeing why beats memorizing: `[[1,2,3],[4,5,6],[7,8,9]]` → transpose → `[[1,4,7],[2,5,8],[3,6,9]]` → reverse each row → `[[7,4,1],[8,5,2],[9,6,3]]`. That last matrix is the clockwise rotation.",
      },
      {
        label: "Step 1: transpose (flip across the main diagonal)",
        text: "Swap `matrix[r][c]` with `matrix[c][r]`. Rows become columns. After this, each original column sits in a row: the values are in the right lines, but mirrored left-to-right from their final spots.",
      },
      {
        label: "Step 2: reverse each row",
        text: "Flip every row horizontally. `1 4 7` becomes `7 4 1`, which is exactly the top row of the rotation. Transpose got each column into a row in top-to-bottom order; reversing fixes it to the bottom-to-top order a clockwise turn needs.",
      },
      {
        label: "Only loop the upper triangle for the transpose",
        text: "Each swap `matrix[r][c] ↔ matrix[c][r]` handles two cells at once: one above the diagonal and its mirror below. So you only visit the upper triangle (`c` from `r+1` onward); the lower half is transposed as a side effect. Visiting both halves would swap every pair twice and cancel out, leaving the matrix unchanged.",
      },
      {
        label: "Complexity",
        text: "O(n²) time: every cell is touched a constant number of times. O(1) extra space: only swaps within the existing matrix.",
      },
    ],
    insight:
      "The core idea: a rotation is two mirrors, transpose (across the diagonal) then reverse rows, and both are plain in-place swaps, so no second matrix is needed.",
    language: "python",
    code: `class Solution:
    def rotate(self, matrix: list[list[int]]) -> None:
        for row in range(len(matrix)):
            for col in range(row + 1, len(matrix)):
                matrix[row][col], matrix[col][row] = matrix[col][row], matrix[row][col]

        for row in matrix:
            row.reverse()`,
    learned: [
      "A 90° clockwise rotation decomposes into transpose + reverse each row: two in-place mirror operations, no extra matrix. (Counter-clockwise is transpose + reverse each column, or reverse each row first then transpose.)",
      "Transposing in place: loop only the upper triangle (`col` from `row + 1`), because one swap exchanges both a top-half cell and its bottom-half mirror. Looping the whole matrix double-swaps each pair and undoes itself.",
      "`row.reverse()` reverses a list in place (mutates, returns `None`): the right tool when a copy is forbidden. `row[::-1]` builds a new reversed list and `reversed(row)` returns an iterator; neither changes `row` itself. Writing `row = row[::-1]` inside the loop only rebinds the loop variable, so the matrix is silently left untouched.",
      "The tuple-swap `a, b = b, a` on two existing cells is itself O(1)-space: it just exchanges values already in the matrix, allocating nothing.",
    ],
    gotchas: [
      "Start the inner loop at `row + 1`, not `0`. Starting at `0` swaps every pair twice (and swaps diagonal cells with themselves pointlessly), leaving the matrix unchanged: a silent no-op bug.",
      "Don't reach for `zip(*matrix)` or a comprehension to transpose: those build a new matrix and violate the in-place rule. The swap loop is the in-place way.",
      "Order matters: transpose then reverse rows for clockwise. Reversing first then transposing gives a counter-clockwise rotation instead.",
    ],
  },
  144: {
    id: 144,
    date: "2026-12-24",
    lcNumber: 136,
    tc: "O(n)",
    summary:
      "Given a non-empty array where every element appears twice except one, find that single element. The catch: linear time and only constant extra space.",
    approach: [
      {
        label: "The constraint rules out the obvious tools",
        text: "Counting with a set or hashmap finds the answer in O(n) time, but it stores up to n/2 values: O(n) extra space, which breaks the rule. Constant time is impossible too, since every element has to be looked at once. So the target is one pass with a fixed number of variables.",
      },
      {
        label: "XOR cancels pairs",
        text: "Two facts: `a ^ a = 0` (a number XORed with itself vanishes) and `a ^ 0 = a` (XORing with zero changes nothing). So if every number that appears twice could meet its twin, all of them would turn into 0, and the single number would be all that's left.",
      },
      {
        label: "Pairs don't need to be next to each other",
        text: "XOR is commutative (`a ^ b = b ^ a`, order doesn't matter) and associative (`(a ^ b) ^ c = a ^ (b ^ c)`, grouping doesn't matter). So XORing the whole array in one running variable gives the same result as XORing it in any order. Mentally sort the array so each pair sits together: `4 ^ 1 ^ 2 ^ 1 ^ 2` becomes `4 ^ (1 ^ 1) ^ (2 ^ 2) = 4 ^ 0 ^ 0 = 4`.",
      },
      {
        label: "What the running value actually is: a row of switches",
        text: "The middle values look like nonsense (on `[4,1,2,1,2]` the running result goes 4, 5, 7, 6, 4). They aren't a total. Think of the result as a row of bit switches: XORing in a number flips the switches where it has a 1 bit. A number seen twice flips its switches twice, back to off. The single number flips its switches once, so they stay on. At the end, the switches that are on spell out the answer.",
      },
      {
        label: "Complexity",
        text: "O(n) time: one pass over the array. O(1) space: a single variable, no matter how big the input.",
      },
    ],
    insight:
      "The core idea: XOR everything into one variable. `a ^ a = 0` makes every pair vanish, and because XOR's order and grouping don't matter, the pairs cancel wherever they sit in the array, leaving only the single number.",
    language: "python",
    code: `class Solution:
    def singleNumber(self, nums: list[int]) -> int:
        ans = 0
        for num in nums:
            ans ^= num

        return ans`,
    learned: [
      "Commutative means order doesn't matter (`a ^ b = b ^ a`); associative means grouping doesn't matter (`(a ^ b) ^ c = a ^ (b ^ c)`). Addition has both; subtraction has neither. Together they're why an XOR chain can be rearranged freely, and why pairs cancel no matter where they are.",
      "XOR works bit by bit: each bit of the result is on exactly when it was flipped an odd number of times. Numbers sharing bits (like 3 = `011` and 1 = `001`) don't break anything, because every bit counts its own flips.",
      "\"Constant extra space\" is the constraint that decides the approach here. The set solution and the XOR solution are both O(n) time; only XOR is O(1) space.",
    ],
    gotchas: [
      "The tempting wrong explanation: \"x ^ y gives some z, and the other x ^ y elsewhere gives z too, so z ^ z = 0.\" The loop never XORs the second x and y with each other: every number goes into the one running `ans`. The real reason pairs cancel is commutativity plus associativity, not pairs meeting up.",
      "A set (add on first sight, remove on second) gets the right answer in O(n) time but uses O(n) space, so it fails the constant-space requirement.",
      "Negative numbers are fine: Python's `^` works on the bits of negative ints too, and `x ^ x = 0` still holds.",
    ],
  },
};

export function getSolution(id: number): NeetCodeSolution | undefined {
  return neetcodeSolutions[id];
}
