// ─── 60-Day DSA Roadmap ───────────────────────────────────────────────────
// Dependency-ordered. Each topic unlocks naturally from the one before.
// Pattern tags are used for cross-topic revision grouping.

export const DIFFICULTY = { EASY: 'easy', MEDIUM: 'medium', HARD: 'hard' }
export const STATUS = { UNSOLVED: 'unsolved', ATTEMPTED: 'attempted', SOLVED: 'solved' }
export const PATTERN_FAMILIES = [
  'Two Pointers', 'Sliding Window', 'Binary Search', 'Hashing',
  'Monotonic Stack', 'Stack/Queue', 'Linked List', 'Recursion',
  'Backtracking', 'Tree DFS', 'Tree BFS', 'BST', 'Heap',
  'Graph BFS', 'Graph DFS', 'Union Find', 'Topological Sort',
  'DP 1D', 'DP 2D', 'DP Knapsack', 'DP String', 'DP Tree',
  'Trie', 'Bit Manipulation', 'Greedy', 'Intervals', 'Math',
]

const p = (id, title, link, difficulty, patterns, notes = '') => ({
  id, title, link, difficulty, patterns,
  defaultNotes: notes,
})

export const ROADMAP = [
  // ══════════════════════════════════════════════
  // WEEK 1: ARRAYS & HASHING (Days 1–7)
  // ══════════════════════════════════════════════
  {
    weekNumber: 1,
    weekLabel: 'Arrays & Hashing',
    weekGoal: 'Build core pattern intuition: frequency maps, prefix sums, two pointers.',
    days: [
      {
        dayNumber: 1,
        topicName: 'Arrays — Two Pointers',
        patternFamily: 'Two Pointers',
        targetCount: 5,
        theoryNote: 'Use two pointers to reduce O(n²) search to O(n) on sorted arrays or same-direction scans.',
        prerequisites: [],
        problems: [
          p('lc-1', 'Two Sum', 'https://leetcode.com/problems/two-sum/', 'easy', ['Hashing']),
          p('lc-167', 'Two Sum II', 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/', 'medium', ['Two Pointers']),
          p('lc-15', '3Sum', 'https://leetcode.com/problems/3sum/', 'medium', ['Two Pointers']),
          p('lc-11', 'Container With Most Water', 'https://leetcode.com/problems/container-with-most-water/', 'medium', ['Two Pointers']),
          p('lc-42', 'Trapping Rain Water', 'https://leetcode.com/problems/trapping-rain-water/', 'hard', ['Two Pointers'], 'Classic — know both two-pointer and monotonic stack solutions'),
        ],
      },
      {
        dayNumber: 2,
        topicName: 'Arrays — Prefix Sum & Hashing',
        patternFamily: 'Hashing',
        targetCount: 5,
        theoryNote: 'prefix[i] = sum of first i elements. XOR tricks and frequency maps reduce time to O(n).',
        prerequisites: ['Hashing basics'],
        problems: [
          p('lc-303', 'Range Sum Query', 'https://leetcode.com/problems/range-sum-query-immutable/', 'easy', ['Math']),
          p('lc-560', 'Subarray Sum Equals K', 'https://leetcode.com/problems/subarray-sum-equals-k/', 'medium', ['Hashing']),
          p('lc-525', 'Contiguous Array', 'https://leetcode.com/problems/contiguous-array/', 'medium', ['Hashing']),
          p('lc-238', 'Product of Array Except Self', 'https://leetcode.com/problems/product-of-array-except-self/', 'medium', ['Math']),
          p('lc-128', 'Longest Consecutive Sequence', 'https://leetcode.com/problems/longest-consecutive-sequence/', 'medium', ['Hashing']),
        ],
      },
      {
        dayNumber: 3,
        topicName: 'Hashing — Advanced Patterns',
        patternFamily: 'Hashing',
        targetCount: 5,
        theoryNote: 'Group by computed key (sorted string, tuple). Use maps for O(1) lookups.',
        prerequisites: [],
        problems: [
          p('lc-49', 'Group Anagrams', 'https://leetcode.com/problems/group-anagrams/', 'medium', ['Hashing']),
          p('lc-347', 'Top K Frequent Elements', 'https://leetcode.com/problems/top-k-frequent-elements/', 'medium', ['Hashing', 'Heap']),
          p('lc-146', 'LRU Cache', 'https://leetcode.com/problems/lru-cache/', 'medium', ['Hashing', 'Linked List']),
          p('lc-380', 'Insert Delete GetRandom O(1)', 'https://leetcode.com/problems/insert-delete-getrandom-o1/', 'medium', ['Hashing']),
          p('lc-706', 'Design HashMap', 'https://leetcode.com/problems/design-hashmap/', 'easy', ['Hashing']),
        ],
      },
      {
        dayNumber: 4,
        topicName: 'Sliding Window — Fixed & Variable',
        patternFamily: 'Sliding Window',
        targetCount: 5,
        theoryNote: 'Expand right always. Shrink left when constraint violated. Track max/min of window.',
        prerequisites: ['Two Pointers'],
        problems: [
          p('lc-643', 'Maximum Average Subarray I', 'https://leetcode.com/problems/maximum-average-subarray-i/', 'easy', ['Sliding Window']),
          p('lc-3', 'Longest Substring Without Repeating Characters', 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', 'medium', ['Sliding Window', 'Hashing']),
          p('lc-424', 'Longest Repeating Character Replacement', 'https://leetcode.com/problems/longest-repeating-character-replacement/', 'medium', ['Sliding Window']),
          p('lc-76', 'Minimum Window Substring', 'https://leetcode.com/problems/minimum-window-substring/', 'hard', ['Sliding Window', 'Hashing'], 'Classic hard — template problem for variable window'),
          p('lc-239', 'Sliding Window Maximum', 'https://leetcode.com/problems/sliding-window-maximum/', 'hard', ['Sliding Window', 'Monotonic Stack']),
        ],
      },
      {
        dayNumber: 5,
        topicName: 'Sliding Window — Practice',
        patternFamily: 'Sliding Window',
        targetCount: 5,
        theoryNote: 'Apply the template: expand → check → shrink. Identify what the window tracks.',
        prerequisites: ['Sliding Window'],
        problems: [
          p('lc-567', 'Permutation in String', 'https://leetcode.com/problems/permutation-in-string/', 'medium', ['Sliding Window', 'Hashing']),
          p('lc-438', 'Find All Anagrams in a String', 'https://leetcode.com/problems/find-all-anagrams-in-a-string/', 'medium', ['Sliding Window', 'Hashing']),
          p('lc-904', 'Fruit Into Baskets', 'https://leetcode.com/problems/fruit-into-baskets/', 'medium', ['Sliding Window']),
          p('lc-1004', 'Max Consecutive Ones III', 'https://leetcode.com/problems/max-consecutive-ones-iii/', 'medium', ['Sliding Window']),
          p('lc-992', 'Subarrays with K Different Integers', 'https://leetcode.com/problems/subarrays-with-k-different-integers/', 'hard', ['Sliding Window']),
        ],
      },
      {
        dayNumber: 6,
        topicName: 'Recursion Fundamentals',
        patternFamily: 'Recursion',
        targetCount: 4,
        theoryNote: 'Every recursive solution: base case + recursive case + trust the recursion. Draw call trees.',
        prerequisites: [],
        problems: [
          p('lc-509', 'Fibonacci Number', 'https://leetcode.com/problems/fibonacci-number/', 'easy', ['Recursion', 'DP 1D']),
          p('lc-70', 'Climbing Stairs', 'https://leetcode.com/problems/climbing-stairs/', 'easy', ['Recursion', 'DP 1D']),
          p('lc-779', 'K-th Symbol in Grammar', 'https://leetcode.com/problems/k-th-symbol-in-grammar/', 'medium', ['Recursion']),
          p('lc-344', 'Reverse String', 'https://leetcode.com/problems/reverse-string/', 'easy', ['Recursion', 'Two Pointers']),
        ],
      },
      {
        dayNumber: 7,
        topicName: 'Week 1 Revision + Weak Spots',
        patternFamily: 'Two Pointers',
        targetCount: 4,
        theoryNote: 'Revision day — re-attempt any problem you rated ≤ 3 this week. Focus on pattern explanation.',
        prerequisites: [],
        problems: [
          p('lc-26', 'Remove Duplicates from Sorted Array', 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/', 'easy', ['Two Pointers']),
          p('lc-75', 'Sort Colors', 'https://leetcode.com/problems/sort-colors/', 'medium', ['Two Pointers'], 'Dutch National Flag — 3-pointer variant'),
          p('lc-287', 'Find the Duplicate Number', 'https://leetcode.com/problems/find-the-duplicate-number/', 'medium', ['Two Pointers', 'Linked List'], 'Floyd\'s cycle detection'),
          p('lc-217', 'Contains Duplicate', 'https://leetcode.com/problems/contains-duplicate/', 'easy', ['Hashing']),
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════
  // WEEK 2: BINARY SEARCH (Days 8–14)
  // ══════════════════════════════════════════════
  {
    weekNumber: 2,
    weekLabel: 'Binary Search',
    weekGoal: 'Master both classic BS and "binary search on the answer" — high placement frequency.',
    days: [
      {
        dayNumber: 8,
        topicName: 'Binary Search — Classic',
        patternFamily: 'Binary Search',
        targetCount: 5,
        theoryNote: 'lo=0, hi=n-1, mid=lo+(hi-lo)/2. Decide which half to keep based on the invariant.',
        prerequisites: [],
        problems: [
          p('lc-704', 'Binary Search', 'https://leetcode.com/problems/binary-search/', 'easy', ['Binary Search']),
          p('lc-35', 'Search Insert Position', 'https://leetcode.com/problems/search-insert-position/', 'easy', ['Binary Search']),
          p('lc-74', 'Search a 2D Matrix', 'https://leetcode.com/problems/search-a-2d-matrix/', 'medium', ['Binary Search']),
          p('lc-33', 'Search in Rotated Sorted Array', 'https://leetcode.com/problems/search-in-rotated-sorted-array/', 'medium', ['Binary Search']),
          p('lc-153', 'Find Minimum in Rotated Sorted Array', 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/', 'medium', ['Binary Search']),
        ],
      },
      {
        dayNumber: 9,
        topicName: 'Binary Search — On Answer',
        patternFamily: 'Binary Search',
        targetCount: 5,
        theoryNote: 'When the answer is a value in a range, binary search that range using a feasibility predicate.',
        prerequisites: ['Binary Search'],
        problems: [
          p('lc-875', 'Koko Eating Bananas', 'https://leetcode.com/problems/koko-eating-bananas/', 'medium', ['Binary Search']),
          p('lc-1011', 'Capacity To Ship Packages', 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/', 'medium', ['Binary Search']),
          p('lc-410', 'Split Array Largest Sum', 'https://leetcode.com/problems/split-array-largest-sum/', 'hard', ['Binary Search']),
          p('lc-162', 'Find Peak Element', 'https://leetcode.com/problems/find-peak-element/', 'medium', ['Binary Search']),
          p('lc-4', 'Median of Two Sorted Arrays', 'https://leetcode.com/problems/median-of-two-sorted-arrays/', 'hard', ['Binary Search']),
        ],
      },
      {
        dayNumber: 10,
        topicName: 'Stack — Basics & Design',
        patternFamily: 'Stack/Queue',
        targetCount: 5,
        theoryNote: 'Stack = LIFO. Use for balanced parens, expression eval, and "most recent valid" patterns.',
        prerequisites: [],
        problems: [
          p('lc-20', 'Valid Parentheses', 'https://leetcode.com/problems/valid-parentheses/', 'easy', ['Stack/Queue']),
          p('lc-155', 'Min Stack', 'https://leetcode.com/problems/min-stack/', 'medium', ['Stack/Queue']),
          p('lc-150', 'Evaluate Reverse Polish Notation', 'https://leetcode.com/problems/evaluate-reverse-polish-notation/', 'medium', ['Stack/Queue']),
          p('lc-22', 'Generate Parentheses', 'https://leetcode.com/problems/generate-parentheses/', 'medium', ['Stack/Queue', 'Backtracking']),
          p('lc-84', 'Largest Rectangle in Histogram', 'https://leetcode.com/problems/largest-rectangle-in-histogram/', 'hard', ['Monotonic Stack']),
        ],
      },
      {
        dayNumber: 11,
        topicName: 'Monotonic Stack',
        patternFamily: 'Monotonic Stack',
        targetCount: 5,
        theoryNote: 'Maintain stack in increasing/decreasing order. Pops happen when invariant is violated — that event IS the answer.',
        prerequisites: ['Stack/Queue'],
        problems: [
          p('lc-496', 'Next Greater Element I', 'https://leetcode.com/problems/next-greater-element-i/', 'easy', ['Monotonic Stack']),
          p('lc-739', 'Daily Temperatures', 'https://leetcode.com/problems/daily-temperatures/', 'medium', ['Monotonic Stack']),
          p('lc-901', 'Online Stock Span', 'https://leetcode.com/problems/online-stock-span/', 'medium', ['Monotonic Stack']),
          p('lc-42', 'Trapping Rain Water', 'https://leetcode.com/problems/trapping-rain-water/', 'hard', ['Monotonic Stack', 'Two Pointers']),
          p('lc-907', 'Sum of Subarray Minimums', 'https://leetcode.com/problems/sum-of-subarray-minimums/', 'medium', ['Monotonic Stack']),
        ],
      },
      {
        dayNumber: 12,
        topicName: 'Queue & Deque',
        patternFamily: 'Stack/Queue',
        targetCount: 4,
        theoryNote: 'Deque for sliding window max/min. Queue for BFS level-order. Circular queue for system design.',
        prerequisites: ['Stack/Queue'],
        problems: [
          p('lc-239', 'Sliding Window Maximum', 'https://leetcode.com/problems/sliding-window-maximum/', 'hard', ['Monotonic Stack', 'Sliding Window']),
          p('lc-622', 'Design Circular Queue', 'https://leetcode.com/problems/design-circular-queue/', 'medium', ['Stack/Queue']),
          p('lc-225', 'Implement Stack using Queues', 'https://leetcode.com/problems/implement-stack-using-queues/', 'easy', ['Stack/Queue']),
          p('lc-232', 'Implement Queue using Stacks', 'https://leetcode.com/problems/implement-queue-using-stacks/', 'easy', ['Stack/Queue']),
        ],
      },
      {
        dayNumber: 13,
        topicName: 'Linked List — Fundamentals',
        patternFamily: 'Linked List',
        targetCount: 5,
        theoryNote: 'Draw the pointer diagram first. Reverse = prev/curr/next dance. Dummy head simplifies edge cases.',
        prerequisites: [],
        problems: [
          p('lc-206', 'Reverse Linked List', 'https://leetcode.com/problems/reverse-linked-list/', 'easy', ['Linked List']),
          p('lc-21', 'Merge Two Sorted Lists', 'https://leetcode.com/problems/merge-two-sorted-lists/', 'easy', ['Linked List']),
          p('lc-141', 'Linked List Cycle', 'https://leetcode.com/problems/linked-list-cycle/', 'easy', ['Linked List', 'Two Pointers']),
          p('lc-142', 'Linked List Cycle II', 'https://leetcode.com/problems/linked-list-cycle-ii/', 'medium', ['Linked List', 'Two Pointers']),
          p('lc-19', 'Remove Nth Node From End', 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/', 'medium', ['Linked List', 'Two Pointers']),
        ],
      },
      {
        dayNumber: 14,
        topicName: 'Linked List — Advanced',
        patternFamily: 'Linked List',
        targetCount: 4,
        theoryNote: 'Reordering uses find-midpoint + reverse second half pattern. Merge sort = divide and conquer on lists.',
        prerequisites: ['Linked List'],
        problems: [
          p('lc-143', 'Reorder List', 'https://leetcode.com/problems/reorder-list/', 'medium', ['Linked List', 'Two Pointers']),
          p('lc-23', 'Merge K Sorted Lists', 'https://leetcode.com/problems/merge-k-sorted-lists/', 'hard', ['Linked List', 'Heap']),
          p('lc-25', 'Reverse Nodes in k-Group', 'https://leetcode.com/problems/reverse-nodes-in-k-group/', 'hard', ['Linked List']),
          p('lc-138', 'Copy List with Random Pointer', 'https://leetcode.com/problems/copy-list-with-random-pointer/', 'medium', ['Linked List', 'Hashing']),
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════
  // WEEK 3: BACKTRACKING & TREES (Days 15–21)
  // ══════════════════════════════════════════════
  {
    weekNumber: 3,
    weekLabel: 'Backtracking & Trees',
    weekGoal: 'Master the recursive tree exploration pattern. Trees are applied recursion.',
    days: [
      {
        dayNumber: 15,
        topicName: 'Backtracking — Subsets & Combinations',
        patternFamily: 'Backtracking',
        targetCount: 5,
        theoryNote: 'Template: choose → recurse → unchoose. Draw the decision tree. Start index prevents duplicates in combinations.',
        prerequisites: ['Recursion'],
        problems: [
          p('lc-78', 'Subsets', 'https://leetcode.com/problems/subsets/', 'medium', ['Backtracking']),
          p('lc-90', 'Subsets II', 'https://leetcode.com/problems/subsets-ii/', 'medium', ['Backtracking']),
          p('lc-77', 'Combinations', 'https://leetcode.com/problems/combinations/', 'medium', ['Backtracking']),
          p('lc-39', 'Combination Sum', 'https://leetcode.com/problems/combination-sum/', 'medium', ['Backtracking']),
          p('lc-40', 'Combination Sum II', 'https://leetcode.com/problems/combination-sum-ii/', 'medium', ['Backtracking']),
        ],
      },
      {
        dayNumber: 16,
        topicName: 'Backtracking — Permutations & Strings',
        patternFamily: 'Backtracking',
        targetCount: 5,
        theoryNote: 'Permutations use visited[] array. Palindrome partitioning uses startIndex + is_palindrome check.',
        prerequisites: ['Backtracking'],
        problems: [
          p('lc-46', 'Permutations', 'https://leetcode.com/problems/permutations/', 'medium', ['Backtracking']),
          p('lc-47', 'Permutations II', 'https://leetcode.com/problems/permutations-ii/', 'medium', ['Backtracking']),
          p('lc-131', 'Palindrome Partitioning', 'https://leetcode.com/problems/palindrome-partitioning/', 'medium', ['Backtracking']),
          p('lc-17', 'Letter Combinations of a Phone Number', 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/', 'medium', ['Backtracking']),
          p('lc-51', 'N-Queens', 'https://leetcode.com/problems/n-queens/', 'hard', ['Backtracking']),
        ],
      },
      {
        dayNumber: 17,
        topicName: 'Trees — DFS Traversals',
        patternFamily: 'Tree DFS',
        targetCount: 5,
        theoryNote: 'Pre/In/Post order are just when you process the node. Every tree problem = figure out what to return from each subtree.',
        prerequisites: ['Recursion'],
        problems: [
          p('lc-144', 'Binary Tree Preorder Traversal', 'https://leetcode.com/problems/binary-tree-preorder-traversal/', 'easy', ['Tree DFS']),
          p('lc-104', 'Maximum Depth of Binary Tree', 'https://leetcode.com/problems/maximum-depth-of-binary-tree/', 'easy', ['Tree DFS']),
          p('lc-543', 'Diameter of Binary Tree', 'https://leetcode.com/problems/diameter-of-binary-tree/', 'easy', ['Tree DFS']),
          p('lc-110', 'Balanced Binary Tree', 'https://leetcode.com/problems/balanced-binary-tree/', 'easy', ['Tree DFS']),
          p('lc-124', 'Binary Tree Maximum Path Sum', 'https://leetcode.com/problems/binary-tree-maximum-path-sum/', 'hard', ['Tree DFS']),
        ],
      },
      {
        dayNumber: 18,
        topicName: 'Trees — BFS & Level Order',
        patternFamily: 'Tree BFS',
        targetCount: 5,
        theoryNote: 'BFS uses a queue. Process level by level. Right/left view = first/last element of each level.',
        prerequisites: ['Tree DFS', 'Stack/Queue'],
        problems: [
          p('lc-102', 'Binary Tree Level Order Traversal', 'https://leetcode.com/problems/binary-tree-level-order-traversal/', 'medium', ['Tree BFS']),
          p('lc-103', 'Binary Tree Zigzag Level Order', 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/', 'medium', ['Tree BFS']),
          p('lc-199', 'Binary Tree Right Side View', 'https://leetcode.com/problems/binary-tree-right-side-view/', 'medium', ['Tree BFS']),
          p('lc-116', 'Populating Next Right Pointers', 'https://leetcode.com/problems/populating-next-right-pointers-in-each-node/', 'medium', ['Tree BFS']),
          p('lc-297', 'Serialize and Deserialize Binary Tree', 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/', 'hard', ['Tree BFS', 'Tree DFS']),
        ],
      },
      {
        dayNumber: 19,
        topicName: 'Trees — LCA & Path Problems',
        patternFamily: 'Tree DFS',
        targetCount: 4,
        theoryNote: 'LCA: if both targets exist in different subtrees, current node is LCA. Path sum: track running sum top-down.',
        prerequisites: ['Tree DFS'],
        problems: [
          p('lc-236', 'Lowest Common Ancestor of Binary Tree', 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/', 'medium', ['Tree DFS']),
          p('lc-112', 'Path Sum', 'https://leetcode.com/problems/path-sum/', 'easy', ['Tree DFS']),
          p('lc-113', 'Path Sum II', 'https://leetcode.com/problems/path-sum-ii/', 'medium', ['Tree DFS', 'Backtracking']),
          p('lc-437', 'Path Sum III', 'https://leetcode.com/problems/path-sum-iii/', 'medium', ['Tree DFS', 'Hashing']),
        ],
      },
      {
        dayNumber: 20,
        topicName: 'BST — Search & Validation',
        patternFamily: 'BST',
        targetCount: 5,
        theoryNote: 'BST invariant: left < root < right. Inorder traversal gives sorted order. Use min/max bounds for validation.',
        prerequisites: ['Tree DFS'],
        problems: [
          p('lc-700', 'Search in a BST', 'https://leetcode.com/problems/search-in-a-binary-search-tree/', 'easy', ['BST']),
          p('lc-98', 'Validate Binary Search Tree', 'https://leetcode.com/problems/validate-binary-search-tree/', 'medium', ['BST']),
          p('lc-230', 'Kth Smallest Element in BST', 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/', 'medium', ['BST']),
          p('lc-235', 'LCA of BST', 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/', 'medium', ['BST']),
          p('lc-450', 'Delete Node in a BST', 'https://leetcode.com/problems/delete-node-in-a-bst/', 'medium', ['BST']),
        ],
      },
      {
        dayNumber: 21,
        topicName: 'Week 3 Revision — Trees & Recursion',
        patternFamily: 'Tree DFS',
        targetCount: 4,
        theoryNote: 'Revision day. Focus on: what does your recursive function return? What does the base case look like?',
        prerequisites: [],
        problems: [
          p('lc-572', 'Subtree of Another Tree', 'https://leetcode.com/problems/subtree-of-another-tree/', 'easy', ['Tree DFS']),
          p('lc-100', 'Same Tree', 'https://leetcode.com/problems/same-tree/', 'easy', ['Tree DFS']),
          p('lc-226', 'Invert Binary Tree', 'https://leetcode.com/problems/invert-binary-tree/', 'easy', ['Tree DFS']),
          p('lc-105', 'Construct Tree from Preorder+Inorder', 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/', 'medium', ['Tree DFS']),
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════
  // WEEK 4: HEAPS & GRAPHS (Days 22–28)
  // ══════════════════════════════════════════════
  {
    weekNumber: 4,
    weekLabel: 'Heaps & Graphs',
    weekGoal: 'Heap for K-problems. Graphs: BFS for shortest path, DFS for connectivity.',
    days: [
      {
        dayNumber: 22,
        topicName: 'Heap — Priority Queue',
        patternFamily: 'Heap',
        targetCount: 5,
        theoryNote: 'Min-heap: smallest at top. For K largest → use min-heap of size K. For K smallest → max-heap.',
        prerequisites: ['Tree BFS'],
        problems: [
          p('lc-703', 'Kth Largest Element in a Stream', 'https://leetcode.com/problems/kth-largest-element-in-a-stream/', 'easy', ['Heap']),
          p('lc-215', 'Kth Largest Element in an Array', 'https://leetcode.com/problems/kth-largest-element-in-an-array/', 'medium', ['Heap']),
          p('lc-973', 'K Closest Points to Origin', 'https://leetcode.com/problems/k-closest-points-to-origin/', 'medium', ['Heap']),
          p('lc-621', 'Task Scheduler', 'https://leetcode.com/problems/task-scheduler/', 'medium', ['Heap', 'Greedy']),
          p('lc-295', 'Find Median from Data Stream', 'https://leetcode.com/problems/find-median-from-data-stream/', 'hard', ['Heap']),
        ],
      },
      {
        dayNumber: 23,
        topicName: 'Graphs — BFS & DFS',
        patternFamily: 'Graph BFS',
        targetCount: 5,
        theoryNote: 'Build adjacency list first. BFS = queue + visited. DFS = stack/recursion + visited. Always mark visited before enqueuing.',
        prerequisites: ['Tree BFS', 'Tree DFS'],
        problems: [
          p('lc-200', 'Number of Islands', 'https://leetcode.com/problems/number-of-islands/', 'medium', ['Graph DFS', 'Graph BFS']),
          p('lc-133', 'Clone Graph', 'https://leetcode.com/problems/clone-graph/', 'medium', ['Graph BFS', 'Hashing']),
          p('lc-695', 'Max Area of Island', 'https://leetcode.com/problems/max-area-of-island/', 'medium', ['Graph DFS']),
          p('lc-417', 'Pacific Atlantic Water Flow', 'https://leetcode.com/problems/pacific-atlantic-water-flow/', 'medium', ['Graph DFS', 'Graph BFS']),
          p('lc-994', 'Rotting Oranges', 'https://leetcode.com/problems/rotting-oranges/', 'medium', ['Graph BFS']),
        ],
      },
      {
        dayNumber: 24,
        topicName: 'Graphs — Shortest Path',
        patternFamily: 'Graph BFS',
        targetCount: 5,
        theoryNote: 'BFS = unweighted shortest path. Dijkstra = weighted, non-negative. Use min-heap + dist array.',
        prerequisites: ['Graph BFS', 'Heap'],
        problems: [
          p('lc-127', 'Word Ladder', 'https://leetcode.com/problems/word-ladder/', 'hard', ['Graph BFS']),
          p('lc-743', 'Network Delay Time', 'https://leetcode.com/problems/network-delay-time/', 'medium', ['Graph BFS']),
          p('lc-787', 'Cheapest Flights Within K Stops', 'https://leetcode.com/problems/cheapest-flights-within-k-stops/', 'medium', ['Graph BFS']),
          p('lc-1091', 'Shortest Path in Binary Matrix', 'https://leetcode.com/problems/shortest-path-in-binary-matrix/', 'medium', ['Graph BFS']),
          p('lc-778', 'Swim in Rising Water', 'https://leetcode.com/problems/swim-in-rising-water/', 'hard', ['Graph BFS', 'Union Find']),
        ],
      },
      {
        dayNumber: 25,
        topicName: 'Graphs — Union Find',
        patternFamily: 'Union Find',
        targetCount: 4,
        theoryNote: 'Union-Find with path compression + union by rank: O(α(n)) per op. Use for dynamic connectivity.',
        prerequisites: ['Graph DFS'],
        problems: [
          p('lc-684', 'Redundant Connection', 'https://leetcode.com/problems/redundant-connection/', 'medium', ['Union Find']),
          p('lc-547', 'Number of Provinces', 'https://leetcode.com/problems/number-of-provinces/', 'medium', ['Union Find', 'Graph DFS']),
          p('lc-721', 'Accounts Merge', 'https://leetcode.com/problems/accounts-merge/', 'medium', ['Union Find', 'Hashing']),
          p('lc-1202', 'Smallest String With Swaps', 'https://leetcode.com/problems/smallest-string-with-swaps/', 'medium', ['Union Find']),
        ],
      },
      {
        dayNumber: 26,
        topicName: 'Graphs — Topological Sort',
        patternFamily: 'Topological Sort',
        targetCount: 4,
        theoryNote: 'Kahn\'s algorithm: process nodes with in-degree 0. DFS: add to result after all neighbors processed.',
        prerequisites: ['Graph DFS', 'Graph BFS'],
        problems: [
          p('lc-207', 'Course Schedule', 'https://leetcode.com/problems/course-schedule/', 'medium', ['Topological Sort', 'Graph DFS']),
          p('lc-210', 'Course Schedule II', 'https://leetcode.com/problems/course-schedule-ii/', 'medium', ['Topological Sort']),
          p('lc-269', 'Alien Dictionary', 'https://leetcode.com/problems/alien-dictionary/', 'hard', ['Topological Sort']),
          p('lc-310', 'Minimum Height Trees', 'https://leetcode.com/problems/minimum-height-trees/', 'medium', ['Topological Sort']),
        ],
      },
      {
        dayNumber: 27,
        topicName: 'Graphs — Advanced Practice',
        patternFamily: 'Graph DFS',
        targetCount: 4,
        theoryNote: 'Identify when a grid problem is really a graph problem. Practice modeling.',
        prerequisites: ['Graph DFS', 'Graph BFS'],
        problems: [
          p('lc-130', 'Surrounded Regions', 'https://leetcode.com/problems/surrounded-regions/', 'medium', ['Graph DFS']),
          p('lc-323', 'Number of Connected Components', 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/', 'medium', ['Graph DFS', 'Union Find']),
          p('lc-261', 'Graph Valid Tree', 'https://leetcode.com/problems/graph-valid-tree/', 'medium', ['Graph DFS', 'Union Find']),
          p('lc-1466', 'Reorder Routes', 'https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/', 'medium', ['Graph DFS']),
        ],
      },
      {
        dayNumber: 28,
        topicName: 'Week 4 Revision — Graphs',
        patternFamily: 'Graph BFS',
        targetCount: 3,
        theoryNote: 'Revision: re-attempt any graph problem you found confusing. Focus on the modeling step.',
        prerequisites: [],
        problems: [
          p('lc-286', 'Walls and Gates', 'https://leetcode.com/problems/walls-and-gates/', 'medium', ['Graph BFS']),
          p('lc-1293', 'Shortest Path in Grid with Obstacles Elimination', 'https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/', 'hard', ['Graph BFS']),
          p('lc-1197', 'Minimum Knight Moves', 'https://leetcode.com/problems/minimum-knight-moves/', 'medium', ['Graph BFS']),
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════
  // WEEK 5–6: DYNAMIC PROGRAMMING (Days 29–42)
  // ══════════════════════════════════════════════
  {
    weekNumber: 5,
    weekLabel: 'Dynamic Programming — 1D & 2D',
    weekGoal: 'DP is pattern recognition. Learn the 8 families, not generic "DP".',
    days: [
      {
        dayNumber: 29,
        topicName: 'DP — 1D Foundations',
        patternFamily: 'DP 1D',
        targetCount: 5,
        theoryNote: 'DP = memoized recursion. Define state, transition, and base case. Draw the dp array.',
        prerequisites: ['Recursion'],
        problems: [
          p('lc-198', 'House Robber', 'https://leetcode.com/problems/house-robber/', 'medium', ['DP 1D']),
          p('lc-213', 'House Robber II', 'https://leetcode.com/problems/house-robber-ii/', 'medium', ['DP 1D']),
          p('lc-300', 'Longest Increasing Subsequence', 'https://leetcode.com/problems/longest-increasing-subsequence/', 'medium', ['DP 1D']),
          p('lc-139', 'Word Break', 'https://leetcode.com/problems/word-break/', 'medium', ['DP 1D', 'Hashing']),
          p('lc-322', 'Coin Change', 'https://leetcode.com/problems/coin-change/', 'medium', ['DP 1D']),
        ],
      },
      {
        dayNumber: 30,
        topicName: 'DP — 2D Grid',
        patternFamily: 'DP 2D',
        targetCount: 5,
        theoryNote: 'dp[i][j] depends on neighbors. Fill row by row. Top-left to bottom-right usually.',
        prerequisites: ['DP 1D'],
        problems: [
          p('lc-62', 'Unique Paths', 'https://leetcode.com/problems/unique-paths/', 'medium', ['DP 2D']),
          p('lc-63', 'Unique Paths II', 'https://leetcode.com/problems/unique-paths-ii/', 'medium', ['DP 2D']),
          p('lc-64', 'Minimum Path Sum', 'https://leetcode.com/problems/minimum-path-sum/', 'medium', ['DP 2D']),
          p('lc-931', 'Minimum Falling Path Sum', 'https://leetcode.com/problems/minimum-falling-path-sum/', 'medium', ['DP 2D']),
          p('lc-1143', 'Longest Common Subsequence', 'https://leetcode.com/problems/longest-common-subsequence/', 'medium', ['DP 2D', 'DP String']),
        ],
      },
      {
        dayNumber: 31,
        topicName: 'DP — Knapsack',
        patternFamily: 'DP Knapsack',
        targetCount: 4,
        theoryNote: '0/1 Knapsack: include or exclude. Subset sum is knapsack with value=weight. Target Sum is sign variant.',
        prerequisites: ['DP 1D'],
        problems: [
          p('lc-416', 'Partition Equal Subset Sum', 'https://leetcode.com/problems/partition-equal-subset-sum/', 'medium', ['DP Knapsack']),
          p('lc-494', 'Target Sum', 'https://leetcode.com/problems/target-sum/', 'medium', ['DP Knapsack', 'Backtracking']),
          p('lc-474', 'Ones and Zeroes', 'https://leetcode.com/problems/ones-and-zeroes/', 'medium', ['DP Knapsack']),
          p('lc-518', 'Coin Change II', 'https://leetcode.com/problems/coin-change-ii/', 'medium', ['DP Knapsack']),
        ],
      },
      {
        dayNumber: 32,
        topicName: 'DP — String Patterns',
        patternFamily: 'DP String',
        targetCount: 4,
        theoryNote: 'dp[i][j] = answer for s1[0..i] and s2[0..j]. Match → extend diagonal. Mismatch → take best neighbor.',
        prerequisites: ['DP 2D'],
        problems: [
          p('lc-72', 'Edit Distance', 'https://leetcode.com/problems/edit-distance/', 'medium', ['DP String']),
          p('lc-115', 'Distinct Subsequences', 'https://leetcode.com/problems/distinct-subsequences/', 'hard', ['DP String']),
          p('lc-516', 'Longest Palindromic Subsequence', 'https://leetcode.com/problems/longest-palindromic-subsequence/', 'medium', ['DP String']),
          p('lc-5', 'Longest Palindromic Substring', 'https://leetcode.com/problems/longest-palindromic-substring/', 'medium', ['DP String', 'Two Pointers']),
        ],
      },
      {
        dayNumber: 33,
        topicName: 'DP — State Machine (Stocks)',
        patternFamily: 'DP 1D',
        targetCount: 4,
        theoryNote: 'State machine DP: define states (holding/not holding). Transition between states on each day.',
        prerequisites: ['DP 1D'],
        problems: [
          p('lc-121', 'Best Time to Buy and Sell Stock', 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/', 'easy', ['DP 1D']),
          p('lc-122', 'Best Time to Buy and Sell Stock II', 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/', 'medium', ['DP 1D', 'Greedy']),
          p('lc-123', 'Best Time to Buy and Sell Stock III', 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/', 'hard', ['DP 1D']),
          p('lc-309', 'Best Time with Cooldown', 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/', 'medium', ['DP 1D']),
        ],
      },
      {
        dayNumber: 34,
        topicName: 'DP — Tree DP',
        patternFamily: 'DP Tree',
        targetCount: 4,
        theoryNote: 'Tree DP: return tuple (include_root, exclude_root). Decide at each node based on children.',
        prerequisites: ['Tree DFS', 'DP 1D'],
        problems: [
          p('lc-337', 'House Robber III', 'https://leetcode.com/problems/house-robber-iii/', 'medium', ['DP Tree']),
          p('lc-968', 'Binary Tree Cameras', 'https://leetcode.com/problems/binary-tree-cameras/', 'hard', ['DP Tree', 'Greedy']),
          p('lc-1339', 'Maximum Product of Splitted Binary Tree', 'https://leetcode.com/problems/maximum-product-of-splitted-binary-tree/', 'medium', ['DP Tree']),
          p('lc-1372', 'Longest ZigZag Path in Binary Tree', 'https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/', 'medium', ['DP Tree']),
        ],
      },
      {
        dayNumber: 35,
        topicName: 'DP — Revision & Mixed',
        patternFamily: 'DP 1D',
        targetCount: 4,
        theoryNote: 'Identify the DP family before coding. What are your states? What does dp[i] represent?',
        prerequisites: [],
        problems: [
          p('lc-91', 'Decode Ways', 'https://leetcode.com/problems/decode-ways/', 'medium', ['DP 1D']),
          p('lc-152', 'Maximum Product Subarray', 'https://leetcode.com/problems/maximum-product-subarray/', 'medium', ['DP 1D']),
          p('lc-53', 'Maximum Subarray', 'https://leetcode.com/problems/maximum-subarray/', 'medium', ['DP 1D']),
          p('lc-1143b', 'Interleaving String', 'https://leetcode.com/problems/interleaving-string/', 'medium', ['DP 2D', 'DP String']),
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════
  // WEEK 6: GREEDY, INTERVALS & TRIES (Days 36–42)
  // ══════════════════════════════════════════════
  {
    weekNumber: 6,
    weekLabel: 'Greedy, Intervals & Tries',
    weekGoal: 'Greedy: locally optimal → globally optimal. Tries for prefix problems.',
    days: [
      {
        dayNumber: 36,
        topicName: 'Greedy Algorithms',
        patternFamily: 'Greedy',
        targetCount: 5,
        theoryNote: 'Prove greedy works by exchange argument. Sort first in most greedy problems.',
        prerequisites: [],
        problems: [
          p('lc-55', 'Jump Game', 'https://leetcode.com/problems/jump-game/', 'medium', ['Greedy']),
          p('lc-45', 'Jump Game II', 'https://leetcode.com/problems/jump-game-ii/', 'medium', ['Greedy']),
          p('lc-134', 'Gas Station', 'https://leetcode.com/problems/gas-station/', 'medium', ['Greedy']),
          p('lc-135', 'Candy', 'https://leetcode.com/problems/candy/', 'hard', ['Greedy']),
          p('lc-763', 'Partition Labels', 'https://leetcode.com/problems/partition-labels/', 'medium', ['Greedy', 'Two Pointers']),
        ],
      },
      {
        dayNumber: 37,
        topicName: 'Intervals',
        patternFamily: 'Intervals',
        targetCount: 4,
        theoryNote: 'Sort by start time. Merge when current.start <= prev.end. Use end-time sort for non-overlap.',
        prerequisites: ['Greedy'],
        problems: [
          p('lc-56', 'Merge Intervals', 'https://leetcode.com/problems/merge-intervals/', 'medium', ['Intervals']),
          p('lc-57', 'Insert Interval', 'https://leetcode.com/problems/insert-interval/', 'medium', ['Intervals']),
          p('lc-435', 'Non-overlapping Intervals', 'https://leetcode.com/problems/non-overlapping-intervals/', 'medium', ['Intervals', 'Greedy']),
          p('lc-252', 'Meeting Rooms', 'https://leetcode.com/problems/meeting-rooms/', 'easy', ['Intervals']),
        ],
      },
      {
        dayNumber: 38,
        topicName: 'Trie (Prefix Tree)',
        patternFamily: 'Trie',
        targetCount: 4,
        theoryNote: 'Trie node has children[26] and isEnd. Insert = create path. Search = traverse path.',
        prerequisites: ['Hashing', 'Tree DFS'],
        problems: [
          p('lc-208', 'Implement Trie', 'https://leetcode.com/problems/implement-trie-prefix-tree/', 'medium', ['Trie']),
          p('lc-211', 'Design Add and Search Words Data Structure', 'https://leetcode.com/problems/design-add-and-search-words-data-structure/', 'medium', ['Trie']),
          p('lc-212', 'Word Search II', 'https://leetcode.com/problems/word-search-ii/', 'hard', ['Trie', 'Backtracking']),
          p('lc-421', 'Maximum XOR of Two Numbers', 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/', 'medium', ['Trie', 'Bit Manipulation']),
        ],
      },
      {
        dayNumber: 39,
        topicName: 'Bit Manipulation',
        patternFamily: 'Bit Manipulation',
        targetCount: 5,
        theoryNote: 'XOR: a^a=0, a^0=a. AND with mask. Left/right shift. n&(n-1) clears lowest set bit.',
        prerequisites: [],
        problems: [
          p('lc-136', 'Single Number', 'https://leetcode.com/problems/single-number/', 'easy', ['Bit Manipulation']),
          p('lc-137', 'Single Number II', 'https://leetcode.com/problems/single-number-ii/', 'medium', ['Bit Manipulation']),
          p('lc-191', 'Number of 1 Bits', 'https://leetcode.com/problems/number-of-1-bits/', 'easy', ['Bit Manipulation']),
          p('lc-338', 'Counting Bits', 'https://leetcode.com/problems/counting-bits/', 'easy', ['Bit Manipulation', 'DP 1D']),
          p('lc-268', 'Missing Number', 'https://leetcode.com/problems/missing-number/', 'easy', ['Bit Manipulation', 'Math']),
        ],
      },
      {
        dayNumber: 40,
        topicName: 'Math & Number Theory',
        patternFamily: 'Math',
        targetCount: 4,
        theoryNote: 'GCD (Euclidean), prime sieve, modular arithmetic. Know when to use math vs. brute force.',
        prerequisites: [],
        problems: [
          p('lc-202', 'Happy Number', 'https://leetcode.com/problems/happy-number/', 'easy', ['Math', 'Two Pointers']),
          p('lc-204', 'Count Primes', 'https://leetcode.com/problems/count-primes/', 'medium', ['Math']),
          p('lc-50', 'Pow(x, n)', 'https://leetcode.com/problems/powx-n/', 'medium', ['Math', 'Recursion']),
          p('lc-43', 'Multiply Strings', 'https://leetcode.com/problems/multiply-strings/', 'medium', ['Math']),
        ],
      },
      {
        dayNumber: 41,
        topicName: 'Mixed — High-Frequency Patterns',
        patternFamily: 'Two Pointers',
        targetCount: 5,
        theoryNote: 'These are company-interview favorites. Time yourself — aim for 20 min per medium.',
        prerequisites: [],
        problems: [
          p('lc-269b', 'Median of Two Sorted Arrays', 'https://leetcode.com/problems/median-of-two-sorted-arrays/', 'hard', ['Binary Search']),
          p('lc-124b', 'Word Search', 'https://leetcode.com/problems/word-search/', 'medium', ['Backtracking']),
          p('lc-647', 'Palindromic Substrings', 'https://leetcode.com/problems/palindromic-substrings/', 'medium', ['Two Pointers', 'DP String']),
          p('lc-79', 'Subarray Product Less Than K', 'https://leetcode.com/problems/subarray-product-less-than-k/', 'medium', ['Sliding Window', 'Two Pointers']),
          p('lc-31', 'Next Permutation', 'https://leetcode.com/problems/next-permutation/', 'medium', ['Two Pointers']),
        ],
      },
      {
        dayNumber: 42,
        topicName: 'Week 6 Revision — DP & Graphs',
        patternFamily: 'DP 1D',
        targetCount: 3,
        theoryNote: 'Final structured revision before mock phase. Identify patterns across all topics.',
        prerequisites: [],
        problems: [
          p('lc-329', 'Longest Increasing Path in Matrix', 'https://leetcode.com/problems/longest-increasing-path-in-a-matrix/', 'hard', ['Graph DFS', 'DP 2D']),
          p('lc-312', 'Burst Balloons', 'https://leetcode.com/problems/burst-balloons/', 'hard', ['DP 2D']),
          p('lc-1048', 'Longest String Chain', 'https://leetcode.com/problems/longest-string-chain/', 'medium', ['DP 1D', 'Hashing']),
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════
  // WEEK 7–8+: MOCK & REVISION PHASE (Days 43–60)
  // ══════════════════════════════════════════════
  {
    weekNumber: 7,
    weekLabel: 'Mock OA + Company-Specific Patterns',
    weekGoal: 'Simulate real OA conditions. Time-box every problem. Build interview fluency.',
    days: [
      {
        dayNumber: 43,
        topicName: 'Mock OA Session 1 — Arrays & BS',
        patternFamily: 'Binary Search',
        targetCount: 3,
        theoryNote: '25-min per problem. Write clean code. Handle edge cases. Explain your approach aloud.',
        prerequisites: [],
        problems: [
          p('lc-m1a', 'Two Sum (Variant)', 'https://leetcode.com/problems/two-sum/', 'easy', ['Hashing']),
          p('lc-m1b', 'Search in Rotated Array II', 'https://leetcode.com/problems/search-in-rotated-sorted-array-ii/', 'medium', ['Binary Search']),
          p('lc-m1c', 'Minimum Size Subarray Sum', 'https://leetcode.com/problems/minimum-size-subarray-sum/', 'medium', ['Sliding Window']),
        ],
      },
      {
        dayNumber: 44,
        topicName: 'Mock OA Session 2 — Trees & Graphs',
        patternFamily: 'Tree DFS',
        targetCount: 3,
        theoryNote: 'Practice explaining while coding. Narrate your thought process.',
        prerequisites: [],
        problems: [
          p('lc-m2a', 'Binary Tree Level Order Traversal II', 'https://leetcode.com/problems/binary-tree-level-order-traversal-ii/', 'medium', ['Tree BFS']),
          p('lc-m2b', 'Course Schedule', 'https://leetcode.com/problems/course-schedule/', 'medium', ['Topological Sort']),
          p('lc-m2c', 'Number of Islands', 'https://leetcode.com/problems/number-of-islands/', 'medium', ['Graph DFS']),
        ],
      },
      {
        dayNumber: 45,
        topicName: 'Mock OA Session 3 — DP Focus',
        patternFamily: 'DP 1D',
        targetCount: 3,
        theoryNote: 'DP in interviews: state the recurrence before coding. Write memoization first if unsure.',
        prerequisites: [],
        problems: [
          p('lc-m3a', 'Coin Change', 'https://leetcode.com/problems/coin-change/', 'medium', ['DP 1D']),
          p('lc-m3b', 'Longest Common Subsequence', 'https://leetcode.com/problems/longest-common-subsequence/', 'medium', ['DP String']),
          p('lc-m3c', 'House Robber', 'https://leetcode.com/problems/house-robber/', 'medium', ['DP 1D']),
        ],
      },
      {
        dayNumber: 46, topicName: 'Pattern Deep Dive — Monotonic Stack', patternFamily: 'Monotonic Stack', targetCount: 4, theoryNote: 'Revisit all monotonic stack problems. Pattern: next greater / previous smaller.', prerequisites: [],
        problems: [
          p('lc-503', 'Next Greater Element II', 'https://leetcode.com/problems/next-greater-element-ii/', 'medium', ['Monotonic Stack']),
          p('lc-1019', 'Next Greater Node In Linked List', 'https://leetcode.com/problems/next-greater-node-in-linked-list/', 'medium', ['Monotonic Stack', 'Linked List']),
          p('lc-85', 'Maximal Rectangle', 'https://leetcode.com/problems/maximal-rectangle/', 'hard', ['Monotonic Stack']),
          p('lc-456', '132 Pattern', 'https://leetcode.com/problems/132-pattern/', 'medium', ['Monotonic Stack']),
        ],
      },
      {
        dayNumber: 47, topicName: 'Pattern Deep Dive — Backtracking', patternFamily: 'Backtracking', targetCount: 4, theoryNote: 'Solve cold. Aim for 30 min per medium. Draw the decision tree before coding.', prerequisites: [],
        problems: [
          p('lc-784', 'Letter Case Permutation', 'https://leetcode.com/problems/letter-case-permutation/', 'medium', ['Backtracking']),
          p('lc-93', 'Restore IP Addresses', 'https://leetcode.com/problems/restore-ip-addresses/', 'medium', ['Backtracking']),
          p('lc-140', 'Word Break II', 'https://leetcode.com/problems/word-break-ii/', 'hard', ['Backtracking', 'DP 1D']),
          p('lc-37', 'Sudoku Solver', 'https://leetcode.com/problems/sudoku-solver/', 'hard', ['Backtracking']),
        ],
      },
      {
        dayNumber: 48, topicName: 'Revision — Weak Pattern Catch-up', patternFamily: 'Hashing', targetCount: 4, theoryNote: 'Use your tracker to identify patterns with confidence ≤ 3. Work on those today.', prerequisites: [],
        problems: [
          p('lc-448', 'Find All Numbers Disappeared in an Array', 'https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/', 'easy', ['Hashing', 'Math']),
          p('lc-41', 'First Missing Positive', 'https://leetcode.com/problems/first-missing-positive/', 'hard', ['Hashing', 'Math']),
          p('lc-442', 'Find All Duplicates in an Array', 'https://leetcode.com/problems/find-all-duplicates-in-an-array/', 'medium', ['Hashing']),
          p('lc-349', 'Intersection of Two Arrays', 'https://leetcode.com/problems/intersection-of-two-arrays/', 'easy', ['Hashing', 'Two Pointers']),
        ],
      },
      {
        dayNumber: 49, topicName: 'Mock OA Session 4 — Mixed Hard', patternFamily: 'Graph BFS', targetCount: 3, theoryNote: 'Hard problems. 40 min each. If stuck at 30 min: pseudocode your approach, then code.', prerequisites: [],
        problems: [
          p('lc-h1', 'Trapping Rain Water', 'https://leetcode.com/problems/trapping-rain-water/', 'hard', ['Two Pointers', 'Monotonic Stack']),
          p('lc-h2', 'Word Ladder', 'https://leetcode.com/problems/word-ladder/', 'hard', ['Graph BFS']),
          p('lc-h3', 'Largest Rectangle in Histogram', 'https://leetcode.com/problems/largest-rectangle-in-histogram/', 'hard', ['Monotonic Stack']),
        ],
      },
    ],
  },
  {
    weekNumber: 8,
    weekLabel: 'Final Revision + Interview Simulation',
    weekGoal: 'Full interview simulation. Clean code. Explain out loud. Time-box strictly.',
    days: [
      {
        dayNumber: 50, topicName: 'System Review — Arrays & Sliding Window', patternFamily: 'Sliding Window', targetCount: 4, theoryNote: 'Speed review. If you can explain the pattern in 2 sentences, you know it.', prerequisites: [],
        problems: [
          p('lc-r1', 'Minimum Window Substring', 'https://leetcode.com/problems/minimum-window-substring/', 'hard', ['Sliding Window']),
          p('lc-r2', 'Longest Substring with At Most K Distinct Characters', 'https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/', 'medium', ['Sliding Window']),
          p('lc-r3', 'Max Consecutive Ones III', 'https://leetcode.com/problems/max-consecutive-ones-iii/', 'medium', ['Sliding Window']),
          p('lc-r4', 'Subarray Sum Equals K', 'https://leetcode.com/problems/subarray-sum-equals-k/', 'medium', ['Hashing']),
        ],
      },
      {
        dayNumber: 51, topicName: 'System Review — Binary Search & Stack', patternFamily: 'Binary Search', targetCount: 4, theoryNote: 'Rapid fire — 15 min per problem. These should feel automatic now.', prerequisites: [],
        problems: [
          p('lc-rbs1', 'Koko Eating Bananas', 'https://leetcode.com/problems/koko-eating-bananas/', 'medium', ['Binary Search']),
          p('lc-rbs2', 'Find Minimum in Rotated Sorted Array', 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/', 'medium', ['Binary Search']),
          p('lc-rbs3', 'Daily Temperatures', 'https://leetcode.com/problems/daily-temperatures/', 'medium', ['Monotonic Stack']),
          p('lc-rbs4', 'Valid Parentheses', 'https://leetcode.com/problems/valid-parentheses/', 'easy', ['Stack/Queue']),
        ],
      },
      {
        dayNumber: 52, topicName: 'System Review — Linked List & Trees', patternFamily: 'Linked List', targetCount: 4, theoryNote: 'Draw the pointer diagram before coding every linked list problem.', prerequisites: [],
        problems: [
          p('lc-rll1', 'Reorder List', 'https://leetcode.com/problems/reorder-list/', 'medium', ['Linked List']),
          p('lc-rll2', 'Copy List with Random Pointer', 'https://leetcode.com/problems/copy-list-with-random-pointer/', 'medium', ['Linked List', 'Hashing']),
          p('lc-rll3', 'Binary Tree Maximum Path Sum', 'https://leetcode.com/problems/binary-tree-maximum-path-sum/', 'hard', ['Tree DFS']),
          p('lc-rll4', 'Serialize and Deserialize Binary Tree', 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/', 'hard', ['Tree BFS']),
        ],
      },
      {
        dayNumber: 53, topicName: 'System Review — DP Finals', patternFamily: 'DP 2D', targetCount: 4, theoryNote: 'State your DP recurrence out loud. If you can\'t, you don\'t know the problem yet.', prerequisites: [],
        problems: [
          p('lc-rdp1', 'Edit Distance', 'https://leetcode.com/problems/edit-distance/', 'medium', ['DP String']),
          p('lc-rdp2', 'Burst Balloons', 'https://leetcode.com/problems/burst-balloons/', 'hard', ['DP 2D']),
          p('lc-rdp3', 'Distinct Subsequences', 'https://leetcode.com/problems/distinct-subsequences/', 'hard', ['DP String']),
          p('lc-rdp4', 'Target Sum', 'https://leetcode.com/problems/target-sum/', 'medium', ['DP Knapsack']),
        ],
      },
      {
        dayNumber: 54, topicName: 'Full Mock Interview — Round 1', patternFamily: 'Two Pointers', targetCount: 2, theoryNote: 'Set a 45-min timer. 2 problems. No hints. Explain your approach before coding.', prerequisites: [],
        problems: [
          p('lc-fi1a', '3Sum', 'https://leetcode.com/problems/3sum/', 'medium', ['Two Pointers']),
          p('lc-fi1b', 'LRU Cache', 'https://leetcode.com/problems/lru-cache/', 'medium', ['Linked List', 'Hashing']),
        ],
      },
      {
        dayNumber: 55, topicName: 'Full Mock Interview — Round 2', patternFamily: 'Graph BFS', targetCount: 2, theoryNote: 'Graph + DP combo. Common in product company onsite rounds.', prerequisites: [],
        problems: [
          p('lc-fi2a', 'Word Ladder', 'https://leetcode.com/problems/word-ladder/', 'hard', ['Graph BFS']),
          p('lc-fi2b', 'Coin Change', 'https://leetcode.com/problems/coin-change/', 'medium', ['DP 1D']),
        ],
      },
      {
        dayNumber: 56, topicName: 'Full Mock Interview — Round 3', patternFamily: 'Tree DFS', targetCount: 2, theoryNote: 'Trees + Backtracking. Handle all edge cases. Write readable code.', prerequisites: [],
        problems: [
          p('lc-fi3a', 'N-Queens', 'https://leetcode.com/problems/n-queens/', 'hard', ['Backtracking']),
          p('lc-fi3b', 'Serialize and Deserialize Binary Tree', 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/', 'hard', ['Tree BFS']),
        ],
      },
      {
        dayNumber: 57, topicName: 'Final Weak-Topic Sweep', patternFamily: 'Monotonic Stack', targetCount: 4, theoryNote: 'Check your tracker. Any confidence ≤ 3? That\'s today\'s focus. Be honest.', prerequisites: [],
        problems: [
          p('lc-fs1', 'Maximal Rectangle', 'https://leetcode.com/problems/maximal-rectangle/', 'hard', ['Monotonic Stack']),
          p('lc-fs2', 'Alien Dictionary', 'https://leetcode.com/problems/alien-dictionary/', 'hard', ['Topological Sort']),
          p('lc-fs3', 'Maximum XOR of Two Numbers', 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/', 'medium', ['Trie']),
          p('lc-fs4', 'Sliding Window Maximum', 'https://leetcode.com/problems/sliding-window-maximum/', 'hard', ['Monotonic Stack']),
        ],
      },
      {
        dayNumber: 58, topicName: 'Rapid Pattern Review — All Families', patternFamily: 'Two Pointers', targetCount: 5, theoryNote: '2 easy + 3 medium. All different pattern families. Speed and accuracy.', prerequisites: [],
        problems: [
          p('lc-rp1', 'Two Sum', 'https://leetcode.com/problems/two-sum/', 'easy', ['Hashing']),
          p('lc-rp2', 'Climbing Stairs', 'https://leetcode.com/problems/climbing-stairs/', 'easy', ['DP 1D']),
          p('lc-rp3', 'Max Area of Island', 'https://leetcode.com/problems/max-area-of-island/', 'medium', ['Graph DFS']),
          p('lc-rp4', 'Merge Intervals', 'https://leetcode.com/problems/merge-intervals/', 'medium', ['Intervals']),
          p('lc-rp5', 'Task Scheduler', 'https://leetcode.com/problems/task-scheduler/', 'medium', ['Heap', 'Greedy']),
        ],
      },
      {
        dayNumber: 59, topicName: 'Final Mock OA — Full Simulation', patternFamily: 'Binary Search', targetCount: 3, theoryNote: 'Timed. 90 minutes. 3 problems. This is what the actual OA feels like. Go.', prerequisites: [],
        problems: [
          p('lc-final1', 'Kth Largest Element in an Array', 'https://leetcode.com/problems/kth-largest-element-in-an-array/', 'medium', ['Heap']),
          p('lc-final2', 'Longest Increasing Subsequence', 'https://leetcode.com/problems/longest-increasing-subsequence/', 'medium', ['DP 1D']),
          p('lc-final3', 'Number of Islands', 'https://leetcode.com/problems/number-of-islands/', 'medium', ['Graph DFS']),
        ],
      },
      {
        dayNumber: 60, topicName: 'Day 60 — Pattern Mastery Audit', patternFamily: 'Two Pointers', targetCount: 3, theoryNote: 'For each pattern family: can you solve a cold medium in 20 minutes? Rate yourself honestly.', prerequisites: [],
        problems: [
          p('lc-audit1', 'Find Median from Data Stream', 'https://leetcode.com/problems/find-median-from-data-stream/', 'hard', ['Heap']),
          p('lc-audit2', 'Word Search II', 'https://leetcode.com/problems/word-search-ii/', 'hard', ['Trie', 'Backtracking']),
          p('lc-audit3', 'Edit Distance', 'https://leetcode.com/problems/edit-distance/', 'medium', ['DP String']),
        ],
      },
    ],
  },
]

// ─── Computed helpers ────────────────────────────────────────────────────────
export function getAllDays() {
  return ROADMAP.flatMap(w => w.days)
}

export function getDayByNumber(n) {
  return getAllDays().find(d => d.dayNumber === n)
}

export function getAllProblems() {
  return getAllDays().flatMap(d => d.problems.map(p => ({ ...p, dayNumber: d.dayNumber, topicName: d.topicName })))
}

export function getTotalDays() {
  return getAllDays().length
}

// Revision intervals in days: [+2, +5, +14, +30]
export const REVIEW_INTERVALS = [2, 5, 14, 30]

export function getNextReviewDate(lastReviewDate, cycleIndex) {
  const interval = REVIEW_INTERVALS[Math.min(cycleIndex, REVIEW_INTERVALS.length - 1)]
  const base = new Date(lastReviewDate)
  base.setDate(base.getDate() + interval)
  return base.toISOString().split('T')[0]
}
