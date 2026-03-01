// Number Sense UIL Practice — Problem Database
// Based on Heath Number Sense Tricks Manual (RevA)
// Topics follow 1 → 1.1 → 1.1.1 hierarchy

const TOPICS = [
  {
    id: "1",
    name: "Multiplication Tricks",
    subtopics: [
      {
        id: "1.1",
        name: "Basic Multiplication Methods",
        categories: [
          {
            id: "1.1.1",
            name: "Multiplying by 11",
            trick: "<strong>Trick: Insert the digit sum between the outer digits.</strong><ul><li>For a 2-digit number AB: the answer is A, (A+B), B — if A+B ≥ 10, carry the 1 left.</li><li>Example: 11 × 43 → 4, (4+3), 3 → <strong>473</strong></li><li>Example: 11 × 78 → 7, (7+8=15), 8 → carry: 8, 5, 8 → <strong>858</strong></li><li>For 3-digit numbers ABC: answer is A, (A+B), (B+C), C (with carries).</li><li>Example: 11 × 253 → 2, (2+5), (5+3), 3 → <strong>2783</strong></li></ul>",
            problems: [
              { q: "11 × 23 = ___", a: 253 },
              { q: "11 × 45 = ___", a: 495 },
              { q: "11 × 67 = ___", a: 737 },
              { q: "11 × 82 = ___", a: 902 },
              { q: "11 × 99 = ___", a: 1089 },
              { q: "11 × 54 = ___", a: 594 },
              { q: "11 × 76 = ___", a: 836 },
              { q: "11 × 38 = ___", a: 418 },
              { q: "11 × 47 = ___", a: 517 },
              { q: "11 × 63 = ___", a: 693 },
              { q: "11 × 253 = ___", a: 2783 },
              { q: "11 × 142 = ___", a: 1562 }
            ]
          },
          {
            id: "1.1.2",
            name: "Multiplying by 12",
            trick: "<strong>Trick: Double each digit and add its right neighbor.</strong><ul><li>For a 2-digit number AB: answer is A×2 + carry, (A×2 + B) ones part, B×2.</li><li>Easier method: 12 × N = 10N + 2N. Split and add.</li><li>Example: 12 × 34 = 340 + 68 = <strong>408</strong></li><li>Example: 12 × 75 = 750 + 150 = <strong>900</strong></li><li>Example: 12 × 48 = 480 + 96 = <strong>576</strong></li><li>Remember: multiply by 10 then add double the number.</li></ul>",
            problems: [
              { q: "12 × 34 = ___", a: 408 },
              { q: "12 × 25 = ___", a: 300 },
              { q: "12 × 43 = ___", a: 516 },
              { q: "12 × 75 = ___", a: 900 },
              { q: "12 × 62 = ___", a: 744 },
              { q: "12 × 88 = ___", a: 1056 },
              { q: "12 × 54 = ___", a: 648 },
              { q: "12 × 37 = ___", a: 444 },
              { q: "12 × 91 = ___", a: 1092 },
              { q: "12 × 46 = ___", a: 552 },
              { q: "12 × 125 = ___", a: 1500 },
              { q: "12 × 250 = ___", a: 3000 }
            ]
          },
          {
            id: "1.1.3",
            name: "Multiplying by 15",
            trick: "<strong>Trick: Multiply by 10, then add half of that result.</strong><ul><li>15 × N = 10N + 5N = 10N + (10N ÷ 2)</li><li>Example: 15 × 24 → 240 + 120 = <strong>360</strong></li><li>Example: 15 × 36 → 360 + 180 = <strong>540</strong></li><li>Alternate: 15 × N = (N × 3) / 2 × 10. If N is even: (N/2) × 30.</li><li>Example: 15 × 44 → 22 × 30 = <strong>660</strong></li><li>For odd N: 15 × 33 → 10×33 + 5×33 = 330 + 165 = <strong>495</strong></li></ul>",
            problems: [
              { q: "15 × 12 = ___", a: 180 },
              { q: "15 × 24 = ___", a: 360 },
              { q: "15 × 36 = ___", a: 540 },
              { q: "15 × 44 = ___", a: 660 },
              { q: "15 × 33 = ___", a: 495 },
              { q: "15 × 52 = ___", a: 780 },
              { q: "15 × 68 = ___", a: 1020 },
              { q: "15 × 84 = ___", a: 1260 },
              { q: "15 × 76 = ___", a: 1140 },
              { q: "15 × 17 = ___", a: 255 },
              { q: "15 × 22 = ___", a: 330 },
              { q: "15 × 48 = ___", a: 720 }
            ]
          },
          {
            id: "1.1.4",
            name: "Multiplying by 25",
            trick: "<strong>Trick: Divide by 4, then multiply by 100 (since 25 = 100/4).</strong><ul><li>25 × N = (N × 100) ÷ 4 = N ÷ 4 × 100</li><li>If N is divisible by 4: 25 × 36 → 36/4 = 9 → 9 × 100 = <strong>900</strong></li><li>If remainder 1: add 25. If remainder 2: add 50. If remainder 3: add 75.</li><li>Example: 25 × 37 → 37/4 = 9 R1 → 900 + 25 = <strong>925</strong></li><li>Example: 25 × 46 → 46/4 = 11 R2 → 1100 + 50 = <strong>1150</strong></li><li>Example: 25 × 47 → 47/4 = 11 R3 → 1100 + 75 = <strong>1175</strong></li></ul>",
            problems: [
              { q: "25 × 36 = ___", a: 900 },
              { q: "25 × 44 = ___", a: 1100 },
              { q: "25 × 52 = ___", a: 1300 },
              { q: "25 × 37 = ___", a: 925 },
              { q: "25 × 46 = ___", a: 1150 },
              { q: "25 × 63 = ___", a: 1575 },
              { q: "25 × 84 = ___", a: 2100 },
              { q: "25 × 99 = ___", a: 2475 },
              { q: "25 × 72 = ___", a: 1800 },
              { q: "25 × 48 = ___", a: 1200 },
              { q: "25 × 17 = ___", a: 425 },
              { q: "25 × 124 = ___", a: 3100 }
            ]
          },
          {
            id: "1.1.5",
            name: "Multiplying by 101",
            trick: "<strong>Trick: Write the number twice, side by side (for 2-digit numbers).</strong><ul><li>101 × AB = AB00 + AB = ABAB</li><li>Example: 101 × 34 = 3434</li><li>Example: 101 × 72 = 7272</li><li>For 3-digit numbers: 101 × 234 = 23400 + 234 = <strong>23634</strong></li><li>Think of it as: N × 101 = N × 100 + N × 1 = 100N + N</li><li>Example: 101 × 56 = 5600 + 56 = <strong>5656</strong></li></ul>",
            problems: [
              { q: "101 × 34 = ___", a: 3434 },
              { q: "101 × 72 = ___", a: 7272 },
              { q: "101 × 56 = ___", a: 5656 },
              { q: "101 × 23 = ___", a: 2323 },
              { q: "101 × 88 = ___", a: 8888 },
              { q: "101 × 47 = ___", a: 4747 },
              { q: "101 × 99 = ___", a: 9999 },
              { q: "101 × 65 = ___", a: 6565 },
              { q: "101 × 11 = ___", a: 1111 },
              { q: "101 × 78 = ___", a: 7878 },
              { q: "101 × 234 = ___", a: 23634 },
              { q: "101 × 152 = ___", a: 15352 }
            ]
          },
          {
            id: "1.1.6",
            name: "Multiplying by 9",
            trick: "<strong>Trick: Multiply by 10, then subtract the number (9N = 10N − N).</strong><ul><li>9 × N = 10N − N. Move decimal right one place, then subtract N.</li><li>Example: 9 × 47 → 470 − 47 = <strong>423</strong></li><li>Example: 9 × 83 → 830 − 83 = <strong>747</strong></li><li>For mental math: the digit sum of any multiple of 9 is always divisible by 9.</li><li>Pattern shortcut for single digits: tens digit = N−1, units digit = 9−(N−1). Example: 9×7 → 6,3 → <strong>63</strong>.</li></ul>",
            problems: [
              { q: "9 × 47 = ___", a: 423 },
              { q: "9 × 83 = ___", a: 747 },
              { q: "9 × 56 = ___", a: 504 },
              { q: "9 × 124 = ___", a: 1116 },
              { q: "9 × 37 = ___", a: 333 },
              { q: "9 × 98 = ___", a: 882 },
              { q: "9 × 246 = ___", a: 2214 },
              { q: "9 × 75 = ___", a: 675 },
              { q: "9 × 64 = ___", a: 576 },
              { q: "9 × 111 = ___", a: 999 },
              { q: "9 × 305 = ___", a: 2745 },
              { q: "9 × 89 = ___", a: 801 }
            ]
          },
          {
            id: "1.1.7",
            name: "Multiplying by 99",
            trick: "<strong>Trick: Multiply by 100, then subtract the number (99N = 100N − N).</strong><ul><li>99 × N = 100N − N. Append two zeros, then subtract N.</li><li>Example: 99 × 34 → 3400 − 34 = <strong>3366</strong></li><li>Example: 99 × 57 → 5700 − 57 = <strong>5643</strong></li><li>Example: 99 × 100 → 10000 − 100 = <strong>9900</strong></li><li>Quick pattern: for 2-digit N, answer is (N−1) followed by (100−N). Example: 99×34 → (33)(66) → <strong>3366</strong>.</li></ul>",
            problems: [
              { q: "99 × 34 = ___", a: 3366 },
              { q: "99 × 57 = ___", a: 5643 },
              { q: "99 × 23 = ___", a: 2277 },
              { q: "99 × 48 = ___", a: 4752 },
              { q: "99 × 76 = ___", a: 7524 },
              { q: "99 × 91 = ___", a: 9009 },
              { q: "99 × 65 = ___", a: 6435 },
              { q: "99 × 12 = ___", a: 1188 },
              { q: "99 × 100 = ___", a: 9900 },
              { q: "99 × 44 = ___", a: 4356 },
              { q: "99 × 88 = ___", a: 8712 },
              { q: "99 × 37 = ___", a: 3663 }
            ]
          },
          {
            id: "1.1.8",
            name: "Multiplying by 111",
            trick: "<strong>Trick: For a 2-digit number AB, the product is A, (A+B), (A+B), B — with carries as needed.</strong><ul><li>111 × AB = 100A + 10A + A + 100B + 10B + B... Think: 111 × N = 100N + 10N + N.</li><li>Faster: 111 × N = N × 100 + N × 11. Use ×11 trick for the second part.</li><li>Example: 111 × 23 → 2300 + 11×23 = 2300 + 253 = <strong>2553</strong></li><li>Example: 111 × 45 → 4500 + 11×45 = 4500 + 495 = <strong>4995</strong></li><li>Pattern for 2-digit AB: answer is A, (A+B), (A+B), B (with carries). Example: 111×24 → 2,6,6,4 → <strong>2664</strong>.</li></ul>",
            problems: [
              { q: "111 × 23 = ___", a: 2553 },
              { q: "111 × 45 = ___", a: 4995 },
              { q: "111 × 24 = ___", a: 2664 },
              { q: "111 × 32 = ___", a: 3552 },
              { q: "111 × 56 = ___", a: 6216 },
              { q: "111 × 81 = ___", a: 8991 },
              { q: "111 × 12 = ___", a: 1332 },
              { q: "111 × 67 = ___", a: 7437 },
              { q: "111 × 43 = ___", a: 4773 },
              { q: "111 × 90 = ___", a: 9990 },
              { q: "111 × 72 = ___", a: 7992 },
              { q: "111 × 35 = ___", a: 3885 }
            ]
          },
          {
            id: "1.1.9",
            name: "Multiplying by 75",
            trick: "<strong>Trick: 75 × N = 3 × (25 × N). Apply the ×25 trick, then multiply by 3.</strong><ul><li>Since 75 = 3 × 25, use: N ÷ 4 × 100, then triple the result.</li><li>If N divisible by 4: 75 × 24 → 24/4=6 → 6×300 = <strong>1800</strong></li><li>Alternatively: 75N = 50N + 25N. Example: 75×28 → 1400+700 = <strong>2100</strong></li><li>Example: 75 × 52 → 52/4=13 → 13×300 = <strong>3900</strong></li><li>For remainder 1: add 75; remainder 2: add 150; remainder 3: add 225.</li><li>Example: 75 × 33 → 33/4=8 R1 → 800×3+75 = 2400+75 = <strong>2475</strong></li></ul>",
            problems: [
              { q: "75 × 12 = ___", a: 900 },
              { q: "75 × 24 = ___", a: 1800 },
              { q: "75 × 36 = ___", a: 2700 },
              { q: "75 × 16 = ___", a: 1200 },
              { q: "75 × 44 = ___", a: 3300 },
              { q: "75 × 48 = ___", a: 3600 },
              { q: "75 × 28 = ___", a: 2100 },
              { q: "75 × 52 = ___", a: 3900 },
              { q: "75 × 68 = ___", a: 5100 },
              { q: "75 × 84 = ___", a: 6300 },
              { q: "75 × 56 = ___", a: 4200 },
              { q: "75 × 40 = ___", a: 3000 }
            ]
          }
        ]
      },
      {
        id: "1.2",
        name: "Numbers Near 100",
        categories: [
          {
            id: "1.2.1",
            name: "Both Numbers Less Than 100 (near 100)",
            trick: "<strong>Trick: Use the complement from 100.</strong><ul><li>For two numbers both slightly less than 100, write their deficits from 100.</li><li>Formula: (100 - a)(100 - b) where a,b are small. Result = 10000 - 100a - 100b + ab</li><li>Simpler: answer = (first - deficit of second) × 100 + (deficit1 × deficit2)</li><li>Example: 97 × 96 → deficits are 3 and 4 → (97-4) × 100 + 3×4 = 9300 + 12 = <strong>9312</strong></li><li>Example: 94 × 98 → deficits 6, 2 → (94-2) × 100 + 12 = 9200 + 12 = <strong>9212</strong></li><li>The left part: subtract one deficit from the other number. Right part: multiply the two deficits.</li></ul>",
            problems: [
              { q: "97 × 96 = ___", a: 9312 },
              { q: "98 × 94 = ___", a: 9212 },
              { q: "99 × 95 = ___", a: 9405 },
              { q: "96 × 93 = ___", a: 8928 },
              { q: "97 × 92 = ___", a: 8924 },
              { q: "95 × 91 = ___", a: 8645 },
              { q: "98 × 97 = ___", a: 9506 },
              { q: "93 × 91 = ___", a: 8463 },
              { q: "99 × 98 = ___", a: 9702 },
              { q: "96 × 94 = ___", a: 9024 },
              { q: "88 × 97 = ___", a: 8536 },
              { q: "92 × 95 = ___", a: 8740 }
            ]
          },
          {
            id: "1.2.2",
            name: "Both Numbers Greater Than 100 (near 100)",
            trick: "<strong>Trick: Use the surplus above 100.</strong><ul><li>For two numbers both slightly above 100, write their surpluses.</li><li>Formula: answer = (first + surplus of second) × 100 + (surplus1 × surplus2)</li><li>Example: 103 × 104 → surpluses 3, 4 → (103+4) × 100 + 3×4 = 10700 + 12 = <strong>10712</strong></li><li>Example: 106 × 108 → surpluses 6, 8 → (106+8) × 100 + 48 = 11400 + 48 = <strong>11448</strong></li><li>The right two digits are the product of the surpluses (pad to 2 digits). The left part is one number plus the other\'s surplus.</li></ul>",
            problems: [
              { q: "103 × 104 = ___", a: 10712 },
              { q: "102 × 105 = ___", a: 10710 },
              { q: "106 × 108 = ___", a: 11448 },
              { q: "107 × 103 = ___", a: 11021 },
              { q: "112 × 104 = ___", a: 11648 },
              { q: "105 × 106 = ___", a: 11130 },
              { q: "108 × 109 = ___", a: 11772 },
              { q: "101 × 109 = ___", a: 11009 },
              { q: "103 × 107 = ___", a: 11021 },
              { q: "111 × 102 = ___", a: 11322 },
              { q: "115 × 104 = ___", a: 11960 },
              { q: "106 × 109 = ___", a: 11554 }
            ]
          },
          {
            id: "1.2.3",
            name: "One Above, One Below 100",
            trick: "<strong>Trick: Subtract the product of surpluses from 100 × (sum approach).</strong><ul><li>If one number is 100+a and the other is 100-b, the product is: 10000 + 100a - 100b - ab</li><li>Rewritten: (100+a)(100-b) = 10000 + 100(a-b) - ab</li><li>Example: 103 × 97 → a=3, b=3 → 10000 + 0 - 9 = <strong>9991</strong></li><li>Example: 106 × 94 → a=6, b=6 → 10000 + 0 - 36 = <strong>9964</strong></li><li>Example: 105 × 96 → a=5, b=4 → 10000 + 100 - 20 = <strong>10080</strong></li><li>This is also the Difference of Squares: (100+a)(100-a) = 10000 - a² when the distance is equal.</li></ul>",
            problems: [
              { q: "103 × 97 = ___", a: 9991 },
              { q: "105 × 95 = ___", a: 9975 },
              { q: "106 × 94 = ___", a: 9964 },
              { q: "104 × 96 = ___", a: 9984 },
              { q: "108 × 92 = ___", a: 9936 },
              { q: "102 × 98 = ___", a: 9996 },
              { q: "110 × 90 = ___", a: 9900 },
              { q: "105 × 96 = ___", a: 10080 },
              { q: "107 × 93 = ___", a: 9951 },
              { q: "103 × 95 = ___", a: 9785 },
              { q: "108 × 97 = ___", a: 10476 },
              { q: "112 × 96 = ___", a: 10752 }
            ]
          },
          {
            id: "1.2.4",
            name: "Two Numbers Equidistant from a Third (a²−b²)",
            trick: "<strong>Trick: (c+d)(c−d) = c² − d². When two numbers are equidistant from a center, use difference of squares.</strong><ul><li>Find the midpoint c and the distance d. Then product = c² − d².</li><li>Example: 37 × 43 → midpoint=40, d=3 → 40²−9 = 1600−9 = <strong>1591</strong></li><li>Example: 28 × 32 → midpoint=30, d=2 → 900−4 = <strong>896</strong></li><li>Example: 47 × 53 → midpoint=50, d=3 → 2500−9 = <strong>2491</strong></li><li>This works whenever the two numbers sum to an even number (so midpoint is an integer).</li><li>Even works across hundreds: 96 × 104 → mid=100, d=4 → 10000−16 = <strong>9984</strong></li></ul>",
            problems: [
              { q: "37 × 43 = ___", a: 1591 },
              { q: "28 × 32 = ___", a: 896 },
              { q: "47 × 53 = ___", a: 2491 },
              { q: "64 × 76 = ___", a: 4864 },
              { q: "96 × 104 = ___", a: 9984 },
              { q: "18 × 22 = ___", a: 396 },
              { q: "33 × 47 = ___", a: 1551 },
              { q: "58 × 62 = ___", a: 3596 },
              { q: "73 × 87 = ___", a: 6351 },
              { q: "49 × 51 = ___", a: 2499 },
              { q: "24 × 36 = ___", a: 864 },
              { q: "95 × 105 = ___", a: 9975 }
            ]
          }
        ]
      },
      {
        id: "1.3",
        name: "Squares and Related",
        categories: [
          {
            id: "1.3.1",
            name: "Squaring Numbers Ending in 5",
            trick: "<strong>Trick: Multiply the tens digit by (tens digit + 1), then append 25.</strong><ul><li>For a number N5 (tens digit N): answer = N × (N+1) followed by 25.</li><li>Example: 35² → 3 × 4 = 12 → append 25 → <strong>1225</strong></li><li>Example: 65² → 6 × 7 = 42 → append 25 → <strong>4225</strong></li><li>Example: 75² → 7 × 8 = 56 → append 25 → <strong>5625</strong></li><li>Example: 105² → 10 × 11 = 110 → append 25 → <strong>11025</strong></li><li>Works for any number ending in 5, including 3-digit numbers.</li></ul>",
            problems: [
              { q: "35² = ___", a: 1225 },
              { q: "45² = ___", a: 2025 },
              { q: "55² = ___", a: 3025 },
              { q: "65² = ___", a: 4225 },
              { q: "75² = ___", a: 5625 },
              { q: "85² = ___", a: 7225 },
              { q: "95² = ___", a: 9025 },
              { q: "25² = ___", a: 625 },
              { q: "15² = ___", a: 225 },
              { q: "105² = ___", a: 11025 },
              { q: "115² = ___", a: 13225 },
              { q: "125² = ___", a: 15625 }
            ]
          },
          {
            id: "1.3.2",
            name: "Squaring Numbers Ending in 1 or 9",
            trick: "<strong>Trick: Square the nearest round number, then adjust.</strong><ul><li>For N ending in 1: N = M+1 where M ends in 0. N² = M² + 2M + 1.</li><li>Example: 41² = 40² + 2(40) + 1 = 1600 + 80 + 1 = <strong>1681</strong></li><li>For N ending in 9: N = M-1 where M ends in 0. N² = M² - 2M + 1.</li><li>Example: 49² = 50² - 2(50) + 1 = 2500 - 100 + 1 = <strong>2401</strong></li><li>Faster: (N-1)(N+1) = N²-1 so N² = (N-1)(N+1)+1. For 41²: 40×42+1 = 1680+1 = <strong>1681</strong>.</li></ul>",
            problems: [
              { q: "31² = ___", a: 961 },
              { q: "41² = ___", a: 1681 },
              { q: "51² = ___", a: 2601 },
              { q: "61² = ___", a: 3721 },
              { q: "71² = ___", a: 5041 },
              { q: "29² = ___", a: 841 },
              { q: "39² = ___", a: 1521 },
              { q: "49² = ___", a: 2401 },
              { q: "59² = ___", a: 3481 },
              { q: "69² = ___", a: 4761 },
              { q: "81² = ___", a: 6561 },
              { q: "79² = ___", a: 6241 }
            ]
          },
          {
            id: "1.3.3",
            name: "Squaring Numbers in the 40s and 60s (near 50)",
            trick: "<strong>Trick: Use 50 as the base and apply the formula (50 ± d)² = 2500 ± 100d + d².</strong><ul><li>For numbers near 50: let d = distance from 50.</li><li>47² → d=3 below 50 → 2500 - 100(3) + 9 = 2500 - 300 + 9 = <strong>2209</strong></li><li>53² → d=3 above 50 → 2500 + 300 + 9 = <strong>2809</strong></li><li>44² → d=6 below 50 → 2500 - 600 + 36 = <strong>1936</strong></li><li>58² → d=8 above 50 → 2500 + 800 + 64 = <strong>3364</strong></li><li>The trick: left part is 25 ± d (in hundreds), right two digits are d².</li></ul>",
            problems: [
              { q: "47² = ___", a: 2209 },
              { q: "53² = ___", a: 2809 },
              { q: "44² = ___", a: 1936 },
              { q: "56² = ___", a: 3136 },
              { q: "42² = ___", a: 1764 },
              { q: "58² = ___", a: 3364 },
              { q: "46² = ___", a: 2116 },
              { q: "54² = ___", a: 2916 },
              { q: "48² = ___", a: 2304 },
              { q: "52² = ___", a: 2704 },
              { q: "43² = ___", a: 1849 },
              { q: "57² = ___", a: 3249 }
            ]
          },
          {
            id: "1.3.4",
            name: "Difference of Squares",
            trick: "<strong>Trick: a² - b² = (a+b)(a-b). Factor before computing.</strong><ul><li>Always check if the expression fits a² - b² and factor it.</li><li>Example: 53² - 47² = (53+47)(53-47) = 100 × 6 = <strong>600</strong></li><li>Example: 81² - 19² = (81+19)(81-19) = 100 × 62 = <strong>6200</strong></li><li>Example: 75² - 25² = (75+25)(75-25) = 100 × 50 = <strong>5000</strong></li><li>Also useful in reverse: recognize products like 63×57 = (60+3)(60-3) = 60² - 9 = 3600 - 9 = <strong>3591</strong>.</li></ul>",
            problems: [
              { q: "53² - 47² = ___", a: 600 },
              { q: "75² - 25² = ___", a: 5000 },
              { q: "81² - 19² = ___", a: 6200 },
              { q: "63 × 57 = ___", a: 3591 },
              { q: "72 × 68 = ___", a: 4896 },
              { q: "55 × 45 = ___", a: 2475 },
              { q: "34² - 26² = ___", a: 480 },
              { q: "99² - 1² = ___", a: 9800 },
              { q: "84 × 76 = ___", a: 6384 },
              { q: "91² - 9² = ___", a: 8200 },
              { q: "65 × 35 = ___", a: 2275 },
              { q: "47² - 43² = ___", a: 360 }
            ]
          },
          {
            id: "1.3.5",
            name: "Special Products: (a ± b)²",
            trick: "<strong>Trick: (a+b)² = a² + 2ab + b². (a−b)² = a² − 2ab + b².</strong><ul><li>Memorize: squaring a sum/difference expands to three terms.</li><li>Example: (30+4)² = 34² = 900 + 240 + 16 = <strong>1156</strong></li><li>Example: (50−3)² = 47² = 2500 − 300 + 9 = <strong>2209</strong></li><li>Use to square any 2-digit number: pick a round base, find offset, apply formula.</li><li>Example: 63² = (60+3)² = 3600 + 360 + 9 = <strong>3969</strong></li><li>Example: 78² = (80−2)² = 6400 − 320 + 4 = <strong>6084</strong></li></ul>",
            problems: [
              { q: "34² = ___", a: 1156 },
              { q: "63² = ___", a: 3969 },
              { q: "78² = ___", a: 6084 },
              { q: "91² = ___", a: 8281 },
              { q: "26² = ___", a: 676 },
              { q: "82² = ___", a: 6724 },
              { q: "67² = ___", a: 4489 },
              { q: "54² = ___", a: 2916 },
              { q: "73² = ___", a: 5329 },
              { q: "38² = ___", a: 1444 },
              { q: "86² = ___", a: 7396 },
              { q: "45² = ___", a: 2025 }
            ]
          },
          {
            id: "1.3.6",
            name: "Sum of Squares 1² + 2² + ... + n²",
            trick: "<strong>Trick: Use the formula n(n+1)(2n+1)/6.</strong><ul><li>1² + 2² + 3² + ... + n² = n(n+1)(2n+1) ÷ 6.</li><li>Example: 1²+2²+...+10² → 10×11×21÷6 = 2310÷6 = <strong>385</strong></li><li>Example: 1²+2²+...+5² = 5×6×11÷6 = 330÷6 = <strong>55</strong></li><li>Shortcut: compute n(n+1) first, then multiply by (2n+1), then divide by 6.</li><li>Check: 1+4+9+16+25 = 55 ✓</li></ul>",
            problems: [
              { q: "1² + 2² + 3² + 4² + 5² = ___", a: 55 },
              { q: "1² + 2² + ... + 10² = ___", a: 385 },
              { q: "1² + 2² + ... + 6² = ___", a: 91 },
              { q: "1² + 2² + ... + 4² = ___", a: 30 },
              { q: "1² + 2² + ... + 8² = ___", a: 204 },
              { q: "What is the sum of the squares of the first 7 positive integers?", a: 140 },
              { q: "1² + 2² + ... + 12² = ___", a: 650 },
              { q: "What is 1² + 2² + ... + 9²?", a: 285 },
              { q: "What is the sum of squares of the first 15 integers?", a: 1240 },
              { q: "1² + 2² + ... + 3² = ___", a: 14 },
              { q: "What is 4² + 5² + 6²?", a: 77 },
              { q: "What is 1² + 2² + ... + 20²?", a: 2870 }
            ]
          },
          {
            id: "1.3.7",
            name: "Multiplying Two Numbers Both Ending in 5",
            trick: "<strong>Trick: (10a+5)(10b+5) = 100ab + 50(a+b) + 25. Last two digits are 25 if a+b is even, 75 if a+b is odd.</strong><ul><li>Left part (hundreds+): a×b + (a+b)÷2 if a+b is even, or a×b + (a+b−1)÷2 if a+b is odd (with 75 ending).</li><li>Example: 35×75 → a=3,b=7, a+b=10 (even) → left=3×7+5=26, right=25 → <strong>2625</strong></li><li>Example: 25×45 → a=2,b=4, a+b=6 (even) → left=8+3=11, right=25 → <strong>1125</strong></li><li>Example: 35×55 → a=3,b=5, a+b=8 (even) → left=15+4=19, right=25 → <strong>1925</strong></li><li>Example: 15×35 → a=1,b=3, a+b=4 (even) → left=3+2=5, right=25 → <strong>525</strong></li></ul>",
            problems: [
              { q: "35 × 75 = ___", a: 2625 },
              { q: "25 × 45 = ___", a: 1125 },
              { q: "35 × 55 = ___", a: 1925 },
              { q: "15 × 35 = ___", a: 525 },
              { q: "45 × 65 = ___", a: 2925 },
              { q: "55 × 75 = ___", a: 4125 },
              { q: "25 × 85 = ___", a: 2125 },
              { q: "65 × 85 = ___", a: 5525 },
              { q: "15 × 95 = ___", a: 1425 },
              { q: "45 × 95 = ___", a: 4275 },
              { q: "35 × 85 = ___", a: 2975 },
              { q: "75 × 95 = ___", a: 7125 }
            ]
          }
        ]
      },
      {
        id: "1.4",
        name: "Special Multiplication Patterns",
        categories: [
          {
            id: "1.4.1",
            name: "Same Tens Digit, Units Sum to 10",
            trick: "<strong>Trick: Multiply tens digit by (tens digit + 1), then append the product of units digits.</strong><ul><li>When two numbers have the same tens digit and their units digits sum to 10:</li><li>Left part: T × (T+1) where T is the tens digit.</li><li>Right part: units digit product (pad to 2 digits if needed).</li><li>Example: 63 × 67 → tens=6, units 3×7=21 → 6×7=42 → <strong>4221</strong></li><li>Example: 84 × 86 → tens=8, units 4×6=24 → 8×9=72 → <strong>7224</strong></li><li>Example: 91 × 99 → tens=9, units 1×9=09 → 9×10=90 → <strong>9009</strong></li></ul>",
            problems: [
              { q: "63 × 67 = ___", a: 4221 },
              { q: "84 × 86 = ___", a: 7224 },
              { q: "72 × 78 = ___", a: 5616 },
              { q: "31 × 39 = ___", a: 1209 },
              { q: "53 × 57 = ___", a: 3021 },
              { q: "44 × 46 = ___", a: 2024 },
              { q: "91 × 99 = ___", a: 9009 },
              { q: "25 × 25 = ___", a: 625 },
              { q: "62 × 68 = ___", a: 4216 },
              { q: "81 × 89 = ___", a: 7209 },
              { q: "74 × 76 = ___", a: 5624 },
              { q: "43 × 47 = ___", a: 2021 }
            ]
          },
          {
            id: "1.4.2",
            name: "Multiplying Reverses",
            trick: "<strong>Trick: For 2-digit reverses AB × BA, use the pattern.</strong><ul><li>AB × BA = (10A+B)(10B+A) = 10A²+AB+10B²+AB... simplify:</li><li>= 100AB + 10(A²+B²) + AB — not so clean. Better to just compute.</li><li>Faster: recognize that AB × BA = 11 × A × B × 10 + ... actually: notice AB × BA is always divisible by 11.</li><li>Key insight: (10a+b)(10b+a) = 10(a²+b²) + 101ab</li><li>Example: 13 × 31 → 10(1+9) + 101(3) = 100 + 303 = <strong>403</strong></li><li>Example: 24 × 42 → 10(4+16) + 101(8) = 200 + 808 = <strong>1008</strong></li><li>Alternatively: 24 × 42 = 24 × 40 + 24 × 2 = 960 + 48 = <strong>1008</strong>.</li></ul>",
            problems: [
              { q: "13 × 31 = ___", a: 403 },
              { q: "24 × 42 = ___", a: 1008 },
              { q: "12 × 21 = ___", a: 252 },
              { q: "23 × 32 = ___", a: 736 },
              { q: "14 × 41 = ___", a: 574 },
              { q: "36 × 63 = ___", a: 2268 },
              { q: "25 × 52 = ___", a: 1300 },
              { q: "34 × 43 = ___", a: 1462 },
              { q: "47 × 74 = ___", a: 3478 },
              { q: "18 × 81 = ___", a: 1458 },
              { q: "27 × 72 = ___", a: 1944 },
              { q: "16 × 61 = ___", a: 976 }
            ]
          },
          {
            id: "1.4.3",
            name: "Multiplying Mixed Numbers (whole + half)",
            trick: "<strong>Trick: For N½ × M½, use: (N + ½)(M + ½) = NM + (N+M)/2 + ¼.</strong><ul><li>When both numbers end in ½: multiply whole parts, add half their sum, add ¼.</li><li>Example: 3½ × 5½ = 15 + (3+5)/2 + 1/4 = 15 + 4 + 0.25 = <strong>19.25 or 77/4</strong></li><li>Example: 7½ × 9½ = 63 + 8 + 0.25 = <strong>71.25 or 285/4</strong></li><li>Special case: N½ × N½ = N² + N + ¼. Example: 5½² = 25 + 5 + 0.25 = <strong>30.25</strong>.</li><li>For N½ × N: just N × N + N/2. Example: 4½ × 4 = 16 + 2 = <strong>18</strong>.</li></ul>",
            problems: [
              { q: "3½ × 5½ = ___", a: "19.25" },
              { q: "7½ × 9½ = ___", a: "71.25" },
              { q: "5½ × 5½ = ___", a: "30.25" },
              { q: "2½ × 4½ = ___", a: "11.25" },
              { q: "6½ × 8½ = ___", a: "55.25" },
              { q: "1½ × 3½ = ___", a: "5.25" },
              { q: "4½ × 6½ = ___", a: "29.25" },
              { q: "10½ × 12½ = ___", a: "131.25" },
              { q: "8½ × 10½ = ___", a: "89.25" },
              { q: "3½ × 7½ = ___", a: "26.25" },
              { q: "9½ × 9½ = ___", a: "90.25" },
              { q: "5½ × 7½ = ___", a: "41.25" }
            ]
          },
          {
            id: "1.4.4",
            name: "General 2-Digit Multiplication (FOIL)",
            trick: "<strong>Trick: Break each number into tens and units, then FOIL: (A+B)(C+D) = AC + AD + BC + BD.</strong><ul><li>Split: 37 × 54 = (30+7)(50+4) = 1500 + 120 + 350 + 28 = <strong>2035</strong></li><li>Alternatively: multiply left-to-right. 37×54 → 37×50 + 37×4 = 1850 + 148 = <strong>1998</strong></li><li>Wait — that gives 1998. Check: 37×54 = 37×50+37×4 = 1850+148 = 1998. Correct.</li><li>Or use cross-multiplication: write both numbers and multiply diagonally.</li><li>Example: 46 × 73 = 46×70 + 46×3 = 3220 + 138 = <strong>3358</strong></li></ul>",
            problems: [
              { q: "37 × 54 = ___", a: 1998 },
              { q: "46 × 73 = ___", a: 3358 },
              { q: "28 × 43 = ___", a: 1204 },
              { q: "67 × 82 = ___", a: 5494 },
              { q: "34 × 56 = ___", a: 1904 },
              { q: "53 × 78 = ___", a: 4134 },
              { q: "62 × 47 = ___", a: 2914 },
              { q: "85 × 36 = ___", a: 3060 },
              { q: "29 × 64 = ___", a: 1856 },
              { q: "74 × 83 = ___", a: 6142 },
              { q: "91 × 47 = ___", a: 4277 },
              { q: "66 × 34 = ___", a: 2244 }
            ]
          },
          {
            id: "1.4.5",
            name: "Double and Half Trick",
            trick: "<strong>Trick: Halve one factor and double the other — the product stays the same.</strong><ul><li>A × B = (A÷2) × (2B) = (2A) × (B÷2). Repeat until one factor is convenient.</li><li>Best when one number is a power of 2 or becomes one after halving.</li><li>Example: 32 × 125 → 16×250 → 8×500 → 4×1000 = <strong>4000</strong></li><li>Example: 16 × 45 → 8×90 → 4×180 → 2×360 = <strong>720</strong></li><li>Example: 64 × 75 → 32×150 → 16×300 → 8×600 = <strong>4800</strong></li><li>Also useful: 15 × 24 → double 15 to 30, halve 24 to 12 → 30×12 = <strong>360</strong></li></ul>",
            problems: [
              { q: "32 × 125 = ___", a: 4000 },
              { q: "16 × 45 = ___", a: 720 },
              { q: "64 × 75 = ___", a: 4800 },
              { q: "15 × 24 = ___", a: 360 },
              { q: "35 × 16 = ___", a: 560 },
              { q: "125 × 48 = ___", a: 6000 },
              { q: "24 × 75 = ___", a: 1800 },
              { q: "32 × 75 = ___", a: 2400 },
              { q: "28 × 25 = ___", a: 700 },
              { q: "45 × 32 = ___", a: 1440 },
              { q: "64 × 125 = ___", a: 8000 },
              { q: "18 × 50 = ___", a: 900 }
            ]
          }
        ]
      },
      {
        id: "1.5",
        name: "Advanced Multiplication",
        categories: [
          {
            id: "1.5.1",
            name: "3-Digit × 2-Digit Multiplication",
            trick: "<strong>Trick: Extend FOIL — ABC × DE using left-to-right partial products.</strong><ul><li>Split: ABC × DE = ABC×D×10 + ABC×E. Compute each part separately.</li><li>Example: 234 × 56 → 234×50 + 234×6 = 11700 + 1404 = <strong>13104</strong></li><li>Or FOIL-style: (200+30+4)(50+6) = 10000+1200+1500+180+200+24 = <strong>13104</strong></li><li>Example: 347 × 83 → 347×80 + 347×3 = 27760 + 1041 = <strong>28801</strong></li><li>Tip: multiply by the tens digit first (shift decimal), then add the units product.</li></ul>",
            problems: [
              { q: "234 × 56 = ___", a: 13104 },
              { q: "347 × 83 = ___", a: 28801 },
              { q: "125 × 64 = ___", a: 8000 },
              { q: "213 × 47 = ___", a: 10011 },
              { q: "456 × 32 = ___", a: 14592 },
              { q: "321 × 54 = ___", a: 17334 },
              { q: "142 × 73 = ___", a: 10366 },
              { q: "265 × 48 = ___", a: 12720 },
              { q: "304 × 25 = ___", a: 7600 },
              { q: "178 × 62 = ___", a: 11036 },
              { q: "215 × 36 = ___", a: 7740 },
              { q: "432 × 75 = ___", a: 32400 }
            ]
          },
          {
            id: "1.5.2",
            name: "Fraction Multiplication: a × (a/b) Trick",
            trick: "<strong>Trick: a × (a/b) = a²/b. Square the number, then divide by b.</strong><ul><li>When multiplying a whole number by a fraction where the numerator equals the whole number: a × (a/b) = a²/b.</li><li>Example: 6 × (6/7) = 36/7 = 5 1/7</li><li>Example: 12 × (12/5) = 144/5 = 28.8</li><li>More general: N × (a/b) — if N and b share a factor, cancel first.</li><li>Example: 15 × (2/3) = 15/3 × 2 = 5 × 2 = <strong>10</strong></li><li>Example: 21 × (5/7) = 3 × 5 = <strong>15</strong></li></ul>",
            problems: [
              { q: "15 × (2/3) = ___", a: 10 },
              { q: "21 × (5/7) = ___", a: 15 },
              { q: "6 × (6/7) = ___", a: "36/7" },
              { q: "18 × (7/9) = ___", a: 14 },
              { q: "24 × (5/8) = ___", a: 15 },
              { q: "35 × (4/7) = ___", a: 20 },
              { q: "16 × (3/4) = ___", a: 12 },
              { q: "30 × (7/6) = ___", a: 35 },
              { q: "45 × (8/9) = ___", a: 40 },
              { q: "28 × (3/7) = ___", a: 12 },
              { q: "50 × (3/5) = ___", a: 30 },
              { q: "12 × (12/5) = ___", a: "144/5" }
            ]
          },
          {
            id: "1.5.3",
            name: "Binomial Approximation",
            trick: "<strong>Trick: (1+x)ⁿ ≈ 1 + nx for small |x|. Higher-order terms are negligible.</strong><ul><li>First-order binomial approximation: (1+x)ⁿ ≈ 1+nx when x is small.</li><li>Example: (1.02)⁵ ≈ 1+5(0.02) = <strong>1.10</strong>. (Exact: 1.1041.)</li><li>Example: (0.98)⁴ = (1−0.02)⁴ ≈ 1−4(0.02) = <strong>0.92</strong>.</li><li>Example: (0.99)³ ≈ 1−3(0.01) = <strong>0.97</strong>.</li><li>The dropped term is proportional to x², so accuracy improves as x→0.</li></ul>",
            problems: [
              { q: "(1.02)⁵ ≈ ___ (binomial approx, 2 decimal places)", a: "1.10" },
              { q: "(0.98)⁴ ≈ ___ (binomial approx, 2 decimal places)", a: "0.92" },
              { q: "(1.03)² ≈ ___ (binomial approx)", a: "1.06" },
              { q: "(1+x)ⁿ ≈ ___ for small x", a: "1+nx" },
              { q: "(0.99)³ ≈ ___ (binomial approx, 2 decimal places)", a: "0.97" },
              { q: "(1.05)⁴ ≈ ___ (binomial approx, 2 decimal places)", a: "1.20" },
              { q: "(1.01)¹⁰ ≈ ___ (binomial approx, 2 decimal places)", a: "1.10" },
              { q: "(0.96)⁵ ≈ ___ (binomial approx, 2 decimal places)", a: "0.80" },
              { q: "(1.04)³ ≈ ___ (binomial approx, 2 decimal places)", a: "1.12" },
              { q: "For small x, which term is dropped in (1+x)² ≈ 1+2x?", a: "x²" },
              { q: "(1.02)¹⁰ ≈ ___ (binomial approx, 2 decimal places)", a: "1.20" },
              { q: "(0.97)³ ≈ ___ (binomial approx, 2 decimal places)", a: "0.91" }
            ]
          },
          {
            id: "1.5.4",
            name: "Multiplying by a Number Near a Round Number",
            trick: "<strong>Trick: A × (R ± d) = A×R ± A×d. Use a nearby round number plus a small offset.</strong><ul><li>Example: 47×99 = 47×100 − 47 = 4700 − 47 = <strong>4653</strong>.</li><li>Example: 53×101 = 53×100 + 53 = 5300 + 53 = <strong>5353</strong>.</li><li>Example: 36×48 = 36×50 − 36×2 = 1800 − 72 = <strong>1728</strong>.</li><li>Choose the round number closest to minimize the offset calculation.</li><li>Also: 7 × (8/7) = 8 (multiply by a fraction just above 1).</li></ul>",
            problems: [
              { q: "47 × 99 = ___", a: 4653 },
              { q: "53 × 101 = ___", a: 5353 },
              { q: "36 × 48 = ___", a: 1728 },
              { q: "24 × 98 = ___", a: 2352 },
              { q: "63 × 101 = ___", a: 6363 },
              { q: "45 × 99 = ___", a: 4455 },
              { q: "75 × 102 = ___", a: 7650 },
              { q: "88 × 99 = ___", a: 8712 },
              { q: "32 × 51 = ___", a: 1632 },
              { q: "67 × 98 = ___", a: 6566 },
              { q: "7 × (8/7) = ___", a: 8 },
              { q: "12 × (13/12) = ___", a: 13 }
            ]
          },
          {
            id: "1.5.5",
            name: "Identity: n² + n = n(n+1)",
            trick: "<strong>Trick: n² + n = n(n+1). Also: (n+1)²−(n+1) = n(n+1). So n²+n = (n+1)²−(n+1).</strong><ul><li>n²+n factors as n(n+1), the product of two consecutive integers.</li><li>This is always even. It equals the (n)th pronic (oblong) number.</li><li>Example: 7²+7 = 56 = 7×8 = 8²−8.</li><li>Sum of first n even numbers = n(n+1). Example: 2+4+6+...+2n = n(n+1).</li><li>Example: 2+4+6+8+10 = 5×6 = <strong>30</strong>.</li></ul>",
            problems: [
              { q: "7² + 7 = ___", a: 56 },
              { q: "12² + 12 = ___", a: 156 },
              { q: "n² + n = ___ (factored form)", a: "n(n+1)" },
              { q: "10² + 10 = ___", a: 110 },
              { q: "15² + 15 = ___", a: 240 },
              { q: "8² + 8 = ___", a: 72 },
              { q: "If n = 9, what is n² + n?", a: 90 },
              { q: "2 + 4 + 6 + 8 + 10 = ___", a: 30 },
              { q: "2 + 4 + 6 + ... + 20 = ___", a: 110 },
              { q: "20² + 20 = ___", a: 420 },
              { q: "(n+1)² − (n+1) = ___ (simplified)", a: "n(n+1)" },
              { q: "5² + 5 = ___", a: 30 }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "2",
    name: "Addition and Subtraction Tricks",
    subtopics: [
      {
        id: "2.1",
        name: "Addition Shortcuts",
        categories: [
          {
            id: "2.1.1",
            name: "Sum of First N Natural Numbers",
            trick: "<strong>Trick: Use the formula S = N(N+1)/2.</strong><ul><li>The sum 1 + 2 + 3 + ... + N = N × (N+1) ÷ 2.</li><li>Example: 1 + 2 + ... + 20 → 20 × 21 ÷ 2 = <strong>210</strong></li><li>Example: 1 + 2 + ... + 50 → 50 × 51 ÷ 2 = <strong>1275</strong></li><li>Example: 1 + 2 + ... + 100 → 100 × 101 ÷ 2 = <strong>5050</strong></li><li>Tip: always multiply first, then halve. If N is even, halve N first: (N/2)(N+1). If N is odd, halve (N+1) first: N × ((N+1)/2).</li></ul>",
            problems: [
              { q: "1 + 2 + 3 + ... + 10 = ___", a: 55 },
              { q: "1 + 2 + 3 + ... + 20 = ___", a: 210 },
              { q: "1 + 2 + 3 + ... + 50 = ___", a: 1275 },
              { q: "1 + 2 + 3 + ... + 100 = ___", a: 5050 },
              { q: "1 + 2 + 3 + ... + 25 = ___", a: 325 },
              { q: "1 + 2 + 3 + ... + 30 = ___", a: 465 },
              { q: "1 + 2 + 3 + ... + 40 = ___", a: 820 },
              { q: "1 + 2 + 3 + ... + 15 = ___", a: 120 },
              { q: "What is the sum of the first 12 natural numbers?", a: 78 },
              { q: "What is the sum of the first 99 natural numbers?", a: 4950 },
              { q: "What is the sum of the integers from 1 to 60?", a: 1830 },
              { q: "What is the sum of the integers from 1 to 45?", a: 1035 }
            ]
          },
          {
            id: "2.1.2",
            name: "Sum of First N Odd Numbers",
            trick: "<strong>Trick: The sum of the first N odd numbers is always N².</strong><ul><li>1 = 1²; 1+3 = 4 = 2²; 1+3+5 = 9 = 3²; and so on.</li><li>Example: 1+3+5+7+9+11 = 6² = <strong>36</strong> (6 terms)</li><li>Example: sum of first 15 odd numbers = 15² = <strong>225</strong></li><li>To find how many odd numbers: the Nth odd number is (2N-1). So find N, then answer is N².</li><li>Example: 1+3+5+...+19 → last term 19 = 2N-1 → N=10 → 10² = <strong>100</strong></li></ul>",
            problems: [
              { q: "1 + 3 + 5 + 7 + 9 = ___", a: 25 },
              { q: "1 + 3 + 5 + ... + 19 = ___", a: 100 },
              { q: "1 + 3 + 5 + ... + 29 = ___", a: 225 },
              { q: "What is the sum of the first 8 odd numbers?", a: 64 },
              { q: "What is the sum of the first 15 odd numbers?", a: 225 },
              { q: "What is the sum of the first 20 odd numbers?", a: 400 },
              { q: "1 + 3 + 5 + ... + 39 = ___", a: 400 },
              { q: "What is the sum of the first 7 odd numbers?", a: 49 },
              { q: "1 + 3 + 5 + ... + 49 = ___", a: 625 },
              { q: "What is the sum of the first 12 odd numbers?", a: 144 },
              { q: "1 + 3 + 5 + ... + 99 = ___", a: 2500 },
              { q: "What is the sum of the first 25 odd numbers?", a: 625 }
            ]
          },
          {
            id: "2.1.3",
            name: "Sum of First N Even Numbers",
            trick: "<strong>Trick: The sum of the first N even numbers is N(N+1).</strong><ul><li>2 = 1×2; 2+4 = 6 = 2×3; 2+4+6 = 12 = 3×4; and so on.</li><li>Formula: 2+4+6+...+2N = N(N+1)</li><li>Example: sum of first 10 even numbers = 10 × 11 = <strong>110</strong></li><li>Example: 2+4+6+...+20 → N=10 → 10×11 = <strong>110</strong></li><li>Example: 2+4+6+...+40 → N=20 → 20×21 = <strong>420</strong></li><li>Alternatively: sum of first N evens = 2(1+2+...+N) = 2 × N(N+1)/2 = N(N+1).</li></ul>",
            problems: [
              { q: "2 + 4 + 6 + 8 + 10 = ___", a: 30 },
              { q: "2 + 4 + 6 + ... + 20 = ___", a: 110 },
              { q: "2 + 4 + 6 + ... + 40 = ___", a: 420 },
              { q: "What is the sum of the first 5 even numbers?", a: 30 },
              { q: "What is the sum of the first 10 even numbers?", a: 110 },
              { q: "What is the sum of the first 15 even numbers?", a: 240 },
              { q: "2 + 4 + 6 + ... + 30 = ___", a: 240 },
              { q: "What is the sum of the first 12 even numbers?", a: 156 },
              { q: "2 + 4 + 6 + ... + 50 = ___", a: 650 },
              { q: "What is the sum of the first 20 even numbers?", a: 420 },
              { q: "2 + 4 + 6 + ... + 100 = ___", a: 2550 },
              { q: "What is the sum of the first 7 even numbers?", a: 56 }
            ]
          },
          {
            id: "2.1.4",
            name: "Arithmetic Series Sum",
            trick: "<strong>Trick: Sum = (number of terms) × (first + last) ÷ 2.</strong><ul><li>An arithmetic series has equally spaced terms. The sum formula is: S = n(a₁ + aₙ)/2, where n is the count of terms.</li><li>Number of terms: n = (last - first)/difference + 1</li><li>Example: 3+6+9+...+30 → n=(30-3)/3+1=10 → S=10(3+30)/2=165. <strong>165</strong></li><li>Example: 5+10+15+...+100 → n=20 → S=20(5+100)/2=1050. <strong>1050</strong></li><li>Example: 2+5+8+...+29 → diff=3, n=10 → S=10(2+29)/2=155. <strong>155</strong></li></ul>",
            problems: [
              { q: "3 + 6 + 9 + ... + 30 = ___", a: 165 },
              { q: "5 + 10 + 15 + ... + 100 = ___", a: 1050 },
              { q: "2 + 5 + 8 + ... + 29 = ___", a: 155 },
              { q: "4 + 8 + 12 + ... + 40 = ___", a: 220 },
              { q: "10 + 20 + 30 + ... + 200 = ___", a: 2100 },
              { q: "1 + 4 + 7 + ... + 28 = ___", a: 145 },
              { q: "7 + 14 + 21 + ... + 70 = ___", a: 385 },
              { q: "3 + 7 + 11 + ... + 39 = ___", a: 210 },
              { q: "6 + 11 + 16 + ... + 51 = ___", a: 285 },
              { q: "2 + 4 + 6 + ... + 24 = ___", a: 156 },
              { q: "5 + 8 + 11 + ... + 35 = ___", a: 200 },
              { q: "100 + 95 + 90 + ... + 5 = ___", a: 1050 }
            ]
          },
          {
            id: "2.1.5",
            name: "Sum of Integers from A to B",
            trick: "<strong>Trick: Count terms, then use S = n(first + last) / 2.</strong><ul><li>Number of integers from A to B (inclusive) = B − A + 1.</li><li>Sum = (number of terms) × (A + B) / 2.</li><li>Example: Sum of integers from 5 to 20 → n = 16 terms → S = 16 × (5+20)/2 = 16 × 12.5 = <strong>200</strong></li><li>Example: Sum from 11 to 30 → n = 20 → S = 20 × (11+30)/2 = 20 × 20.5 = <strong>410</strong></li><li>Trick check: paired sums are all equal to (A+B). Multiply by n/2 pairs.</li></ul>",
            problems: [
              { q: "What is the sum of integers from 5 to 20?", a: 200 },
              { q: "What is the sum of integers from 11 to 30?", a: 410 },
              { q: "What is the sum of integers from 1 to 50?", a: 1275 },
              { q: "What is the sum of integers from 10 to 19?", a: 145 },
              { q: "What is the sum of integers from 21 to 40?", a: 610 },
              { q: "What is the sum of integers from 50 to 100?", a: 3825 },
              { q: "What is the sum of integers from 6 to 15?", a: 105 },
              { q: "What is the sum of integers from 31 to 60?", a: 1365 },
              { q: "How many integers are there from 7 to 25?", a: 19 },
              { q: "What is the sum of integers from 100 to 200?", a: 15150 },
              { q: "What is the sum of integers from 25 to 75?", a: 2550 },
              { q: "What is the sum of integers from 41 to 50?", a: 455 }
            ]
          }
        ]
      },
      {
        id: "2.2",
        name: "Subtraction Tricks",
        categories: [
          {
            id: "2.2.1",
            name: "Subtracting Reverses (3-digit)",
            trick: "<strong>Trick: The difference of a 3-digit number and its reverse is always divisible by 99, and the middle digit of the result is always 9.</strong><ul><li>For ABC - CBA (assuming A > C): result = (A-C) × 100 + 9 × 10 + (C-A+10)... actually: = (A-C) × 99.</li><li>More precisely: ABC - CBA = (100A+10B+C) - (100C+10B+A) = 99(A-C).</li><li>Example: 752 - 257 = 99 × (7-2) = 99 × 5 = <strong>495</strong></li><li>Example: 831 - 138 = 99 × (8-1) = 99 × 7 = <strong>693</strong></li><li>The answer always has a 9 in the tens place! Outer digits: (A-C) and (10+C-A) which sum to 9.</li></ul>",
            problems: [
              { q: "752 - 257 = ___", a: 495 },
              { q: "831 - 138 = ___", a: 693 },
              { q: "964 - 469 = ___", a: 495 },
              { q: "873 - 378 = ___", a: 495 },
              { q: "651 - 156 = ___", a: 495 },
              { q: "942 - 249 = ___", a: 693 },
              { q: "743 - 347 = ___", a: 396 },
              { q: "821 - 128 = ___", a: 693 },
              { q: "530 - 035 = ___", a: 495 },
              { q: "761 - 167 = ___", a: 594 },
              { q: "850 - 058 = ___", a: 792 },
              { q: "962 - 269 = ___", a: 693 }
            ]
          },
          {
            id: "2.2.2",
            name: "Subtracting from Powers of 10",
            trick: "<strong>Trick: Subtract each digit from 9 except the last, which you subtract from 10.</strong><ul><li>For 10ⁿ - N: all digits of N except the units digit are subtracted from 9; units digit is subtracted from 10.</li><li>Example: 1000 - 374 → (9-3),(9-7),(10-4) = 626. <strong>626</strong></li><li>Example: 10000 - 2583 → (9-2),(9-5),(9-8),(10-3) = 7417. <strong>7417</strong></li><li>Example: 100 - 63 → (9-6),(10-3) = 37. <strong>37</strong></li><li>Watch out for trailing zeros in N: 1000 - 300 → think of it as 1000-300 = 700 directly.</li></ul>",
            problems: [
              { q: "1000 - 374 = ___", a: 626 },
              { q: "1000 - 583 = ___", a: 417 },
              { q: "10000 - 2583 = ___", a: 7417 },
              { q: "100 - 63 = ___", a: 37 },
              { q: "1000 - 742 = ___", a: 258 },
              { q: "10000 - 3746 = ___", a: 6254 },
              { q: "1000 - 198 = ___", a: 802 },
              { q: "100000 - 34567 = ___", a: 65433 },
              { q: "1000 - 829 = ___", a: 171 },
              { q: "10000 - 1111 = ___", a: 8889 },
              { q: "100 - 47 = ___", a: 53 },
              { q: "1000 - 456 = ___", a: 544 }
            ]
          },
          {
            id: "2.2.3",
            name: "Complement Method",
            trick: "<strong>Trick: Add the complement to simplify subtraction.</strong><ul><li>The 10-complement of a digit d is (10-d). Use it to avoid borrowing.</li><li>To compute A - B: round B up to nearest easy number, subtract, then add back the difference.</li><li>Example: 325 - 198 → 325 - 200 + 2 = 125 + 2 = <strong>127</strong></li><li>Example: 500 - 273 → 500 - 273: digits method (9-2),(9-7),(10-3) = <strong>227</strong></li><li>Example: 834 - 597 → 834 - 600 + 3 = 234 + 3 = <strong>237</strong></li><li>Great for problems where the subtrahend is close to a round number.</li></ul>",
            problems: [
              { q: "325 - 198 = ___", a: 127 },
              { q: "500 - 273 = ___", a: 227 },
              { q: "834 - 597 = ___", a: 237 },
              { q: "1000 - 437 = ___", a: 563 },
              { q: "752 - 399 = ___", a: 353 },
              { q: "600 - 248 = ___", a: 352 },
              { q: "2000 - 683 = ___", a: 1317 },
              { q: "450 - 297 = ___", a: 153 },
              { q: "1200 - 498 = ___", a: 702 },
              { q: "700 - 356 = ___", a: 344 },
              { q: "3000 - 1247 = ___", a: 1753 },
              { q: "900 - 463 = ___", a: 437 }
            ]
          }
        ]
      },
      {
        id: "2.3",
        name: "Mean, Median, and Mode",
        categories: [
          {
            id: "2.3.1",
            name: "Mean (Average)",
            trick: "<strong>Trick: Mean = (sum of all values) ÷ (number of values).</strong><ul><li>Add all numbers together, then divide by the count.</li><li>Example: Mean of 4, 7, 9, 12, 18 → sum = 50, count = 5 → 50/5 = <strong>10</strong></li><li>Shortcut: if values are evenly spaced, the mean = the middle value.</li><li>Example: Mean of 10, 20, 30, 40, 50 → middle = <strong>30</strong></li><li>If one value is unknown but mean is given: unknown = mean × count − sum of known values.</li><li>Example: Mean of 5 numbers is 12. Four numbers are 8,10,14,16. Fifth = 60−48 = <strong>12</strong>.</li></ul>",
            problems: [
              { q: "What is the mean of 4, 7, 9, 12, 18?", a: 10 },
              { q: "What is the mean of 10, 20, 30, 40, 50?", a: 30 },
              { q: "What is the mean of 5, 5, 5, 5, 5?", a: 5 },
              { q: "What is the mean of 3, 6, 9?", a: 6 },
              { q: "What is the mean of 100, 200, 300, 400?", a: 250 },
              { q: "The mean of 4 numbers is 15. Three are 10, 12, 18. What is the fourth?", a: 20 },
              { q: "What is the mean of 1, 2, 3, 4, 5, 6, 7, 8, 9, 10?", a: 5.5 },
              { q: "What is the mean of 8, 13, 17, 22?", a: 15 },
              { q: "A student scored 82, 91, 74, 88, 95. What is the mean score?", a: 86 },
              { q: "What is the mean of 50 and 100?", a: 75 },
              { q: "The mean of 6 numbers is 20. Five of them are 15,18,22,24,19. What is the sixth?", a: 22 },
              { q: "What is the mean of 0, 10, 20, 30, 40, 50?", a: 25 }
            ]
          },
          {
            id: "2.3.2",
            name: "Median and Mode",
            trick: "<strong>Trick: Median = middle value when sorted. Mode = most frequent value.</strong><ul><li>To find the median: sort the values; for odd count, take the middle; for even count, average the two middle values.</li><li>Example: Median of 3, 7, 9, 12, 15 → middle is <strong>9</strong>.</li><li>Example: Median of 4, 8, 10, 14 → average of 8 and 10 = <strong>9</strong>.</li><li>Mode: the value that appears most often. A set can have no mode, one mode, or multiple modes.</li><li>Example: Mode of 2, 3, 3, 5, 7, 7, 7 → <strong>7</strong>.</li></ul>",
            problems: [
              { q: "What is the median of 3, 7, 9, 12, 15?", a: 9 },
              { q: "What is the median of 4, 8, 10, 14?", a: 9 },
              { q: "What is the mode of 2, 3, 3, 5, 7, 7, 7?", a: 7 },
              { q: "What is the median of 1, 3, 5, 7, 9, 11?", a: 6 },
              { q: "What is the mode of 4, 4, 4, 6, 7, 8, 8?", a: 4 },
              { q: "What is the median of 10, 20, 30?", a: 20 },
              { q: "A data set is: 5, 3, 8, 3, 7, 3. What is the mode?", a: 3 },
              { q: "What is the median of 2, 4, 6, 8, 10, 12?", a: 7 },
              { q: "What is the median of 15, 22, 8, 31, 10 (sorted)?", a: 15 },
              { q: "A set has values 5, 5, 6, 7, 7. What is the mode?", a: "5 and 7" },
              { q: "What is the median of 100, 200, 300, 400, 500?", a: 300 },
              { q: "What is the mode of 1, 2, 3, 4, 5?", a: "No mode" }
            ]
          }
        ]
      },
      {
        id: "2.4",
        name: "Fraction Addition Tricks",
        categories: [
          {
            id: "2.4.1",
            name: "a/b + b/a Pattern",
            trick: "<strong>Trick: a/b + b/a = (a² + b²)/(ab). Also: a/b − b/a = (a²−b²)/(ab).</strong><ul><li>When adding a fraction and its reciprocal: common denominator is ab, numerators are a² and b².</li><li>Example: 2/3 + 3/2 = (4+9)/6 = <strong>13/6</strong></li><li>Example: 3/4 + 4/3 = (9+16)/12 = <strong>25/12</strong></li><li>Note: a/b + b/a ≥ 2 for all positive a,b (AM-GM inequality).</li><li>Example: 1/5 + 5/1 = 1/5 + 5 = 26/5 = <strong>5.2</strong></li><li>Subtraction: 5/4 − 4/5 = (25−16)/20 = <strong>9/20</strong></li></ul>",
            problems: [
              { q: "2/3 + 3/2 = ___", a: "13/6" },
              { q: "3/4 + 4/3 = ___", a: "25/12" },
              { q: "1/2 + 2/1 = ___", a: "5/2" },
              { q: "5/4 − 4/5 = ___", a: "9/20" },
              { q: "2/5 + 5/2 = ___", a: "29/10" },
              { q: "1/3 + 3/1 = ___", a: "10/3" },
              { q: "3/5 + 5/3 = ___", a: "34/15" },
              { q: "4/7 + 7/4 = ___", a: "65/28" },
              { q: "1/4 + 4/1 = ___", a: "17/4" },
              { q: "2/7 + 7/2 = ___", a: "53/14" },
              { q: "3/7 − 7/3 = ___", a: "-40/21" },
              { q: "5/6 + 6/5 = ___", a: "61/30" }
            ]
          },
          {
            id: "2.4.2",
            name: "Telescoping Sums",
            trick: "<strong>Trick: 1/(n(n+1)) = 1/n − 1/(n+1). The sum collapses to first − last term.</strong><ul><li>Key identity: 1/(n(n+1)) = 1/n − 1/(n+1). This is partial fractions.</li><li>Sum: 1/(1×2) + 1/(2×3) + ... + 1/(n(n+1)) = 1 − 1/(n+1) = n/(n+1).</li><li>Example: 1/6 + 1/12 + 1/20 + 1/30 = 1/(2×3)+1/(3×4)+1/(4×5)+1/(5×6) = 1/2−1/6 = <strong>1/3</strong></li><li>Similarly: a/b·(b+1) + a/(b+1)·(b+2) + ... also telescopes.</li><li>Example: 1/2 + 1/6 + 1/12 + 1/20 = (1/1−1/5) = <strong>4/5</strong></li></ul>",
            problems: [
              { q: "1/(1×2) + 1/(2×3) + 1/(3×4) + 1/(4×5) = ___", a: "4/5" },
              { q: "1/(1×2) + 1/(2×3) + ... + 1/(9×10) = ___", a: "9/10" },
              { q: "1/6 + 1/12 + 1/20 + 1/30 = ___", a: "1/3" },
              { q: "1/(2×3) + 1/(3×4) + 1/(4×5) = ___", a: "3/10" },
              { q: "1/(1×2) + 1/(2×3) = ___", a: "2/3" },
              { q: "1/2 + 1/6 + 1/12 + 1/20 + 1/30 = ___", a: "5/6" },
              { q: "1/(5×6) + 1/(6×7) + 1/(7×8) = ___", a: "1/10" },
              { q: "Sum: 1/(1×2) + 1/(2×3) + ... + 1/(99×100) = ___", a: "99/100" },
              { q: "1/(3×4) + 1/(4×5) + 1/(5×6) + 1/(6×7) = ___", a: "1/6" },
              { q: "1/2 + 1/6 + 1/12 = ___", a: "3/4" },
              { q: "1/(10×11) + 1/(11×12) + 1/(12×13) = ___", a: "3/130" },
              { q: "What does 1/(n(n+1)) equal using partial fractions?", a: "1/n - 1/(n+1)" }
            ]
          }
        ]
      },
      {
        id: "2.5",
        name: "Subtraction Tricks",
        categories: [
          {
            id: "2.5.1",
            name: "Complement Method (Subtracting from Powers of 10)",
            trick: "<strong>Trick: 10ⁿ − N = complement. Subtract each digit from 9, then add 1 to the last digit.</strong><ul><li>10's complement of N: subtract each digit from 9, add 1 to rightmost → gives 10ⁿ−N.</li><li>9's complement of N: subtract each digit from 9 (no +1 at end).</li><li>Example: 1000 − 374 → 9's complement = 625 → add 1 → <strong>626</strong>.</li><li>Example: 10000 − 3765 → complement of 3765: 9999−3765=6234, +1=<strong>6235</strong>.</li><li>Useful for mental subtraction from round numbers.</li></ul>",
            problems: [
              { q: "1000 − 374 = ___", a: 626 },
              { q: "1000 − 237 = ___", a: 763 },
              { q: "1000 − 861 = ___", a: 139 },
              { q: "100 − 63 = ___", a: 37 },
              { q: "1000 − 508 = ___", a: 492 },
              { q: "What is the 9's complement of 374?", a: 625 },
              { q: "What is the 10's complement of 374?", a: 626 },
              { q: "10000 − 3765 = ___", a: 6235 },
              { q: "1000 − 999 = ___", a: 1 },
              { q: "100 − 47 = ___", a: 53 },
              { q: "10000 − 4321 = ___", a: 5679 },
              { q: "What is the 9's complement of 258?", a: 741 }
            ]
          },
          {
            id: "2.5.2",
            name: "Fraction Subtraction: Consecutive Pattern",
            trick: "<strong>Trick: N/(N+1) − (N−1)/N = 1/(N(N+1)). Recognize the pattern to instantly find small differences.</strong><ul><li>Consecutive fractions: a/b − c/d = (ad−bc)/(bd).</li><li>Pattern: if fractions are n/(n+1) − (n−1)/n = 1/(n(n+1)).</li><li>Example: 3/4 − 2/3 = (9−8)/12 = <strong>1/12</strong>.</li><li>Example: 5/6 − 4/5 = (25−24)/30 = <strong>1/30</strong>.</li><li>Example: 7/8 − 6/7 = (49−48)/56 = <strong>1/56</strong>.</li></ul>",
            problems: [
              { q: "3/4 − 2/3 = ___", a: "1/12" },
              { q: "5/6 − 4/5 = ___", a: "1/30" },
              { q: "7/8 − 6/7 = ___", a: "1/56" },
              { q: "4/5 − 3/4 = ___", a: "1/20" },
              { q: "2/3 − 1/2 = ___", a: "1/6" },
              { q: "6/7 − 5/6 = ___", a: "1/42" },
              { q: "N/(N+1) − (N−1)/N = ___ (simplified form)", a: "1/(N(N+1))" },
              { q: "5/4 − 4/3 = ___", a: "1/12" },
              { q: "9/10 − 8/9 = ___", a: "1/90" },
              { q: "3/5 − 2/5 = ___", a: "1/5" },
              { q: "7/6 − 5/6 = ___", a: "1/3" },
              { q: "10/11 − 9/10 = ___", a: "1/110" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "3",
    name: "Division and Remainders",
    subtopics: [
      {
        id: "3.1",
        name: "Divisibility Rules",
        categories: [
          {
            id: "3.1.1",
            name: "Divisibility by 3 and 9",
            trick: "<strong>Trick: A number is divisible by 3 (or 9) if the sum of its digits is divisible by 3 (or 9).</strong><ul><li>Divisible by 3: digit sum divisible by 3. Example: 372 → 3+7+2=12, 12÷3=4. Yes.</li><li>Divisible by 9: digit sum divisible by 9. Example: 729 → 7+2+9=18, 18÷9=2. Yes.</li><li>Example: Is 4527 divisible by 9? → 4+5+2+7=18 → Yes, 18÷9=2. <strong>Yes</strong></li><li>The digit sum also gives the remainder when dividing by 9 (if not exactly divisible).</li><li>Example: 247 ÷ 9 → 2+4+7=13 → 13÷9 remainder 4 → remainder is <strong>4</strong></li></ul>",
            problems: [
              { q: "Is 372 divisible by 3? (Yes/No)", a: "Yes" },
              { q: "Is 729 divisible by 9? (Yes/No)", a: "Yes" },
              { q: "Is 4527 divisible by 9? (Yes/No)", a: "Yes" },
              { q: "Is 5831 divisible by 3? (Yes/No)", a: "No" },
              { q: "What is the digit sum of 6372?", a: 18 },
              { q: "Is 1234 divisible by 3? (Yes/No)", a: "No" },
              { q: "Is 2088 divisible by 9? (Yes/No)", a: "Yes" },
              { q: "What is the smallest digit that makes 47_2 divisible by 9?", a: 8 },
              { q: "Is 54321 divisible by 3? (Yes/No)", a: "Yes" },
              { q: "What digit sum guarantees divisibility by 9 (between 10 and 20)?", a: 18 },
              { q: "Is 9999 divisible by 9? (Yes/No)", a: "Yes" },
              { q: "Is 10002 divisible by 3? (Yes/No)", a: "Yes" }
            ]
          },
          {
            id: "3.1.2",
            name: "Divisibility by 4, 8, and Powers of 2",
            trick: "<strong>Trick: Check the last 1, 2, or 3 digits for divisibility by 2, 4, or 8.</strong><ul><li>Divisible by 2: last digit is even (0,2,4,6,8).</li><li>Divisible by 4: last TWO digits form a number divisible by 4.</li><li>Divisible by 8: last THREE digits form a number divisible by 8.</li><li>Example: 3724 ÷ 4 → last two digits 24, 24÷4=6. <strong>Divisible by 4.</strong></li><li>Example: 5832 ÷ 8 → last three digits 832, 832÷8=104. <strong>Divisible by 8.</strong></li><li>Example: Is 2356 divisible by 4? → 56÷4=14. Yes.</li></ul>",
            problems: [
              { q: "Is 3724 divisible by 4? (Yes/No)", a: "Yes" },
              { q: "Is 5832 divisible by 8? (Yes/No)", a: "Yes" },
              { q: "Is 2356 divisible by 4? (Yes/No)", a: "Yes" },
              { q: "Is 7146 divisible by 4? (Yes/No)", a: "No" },
              { q: "Is 9104 divisible by 8? (Yes/No)", a: "Yes" },
              { q: "Is 3518 divisible by 4? (Yes/No)", a: "No" },
              { q: "Is 1248 divisible by 8? (Yes/No)", a: "Yes" },
              { q: "Is 6732 divisible by 4? (Yes/No)", a: "Yes" },
              { q: "Is 4680 divisible by 8? (Yes/No)", a: "Yes" },
              { q: "Is 2234 divisible by 4? (Yes/No)", a: "No" },
              { q: "Is 5000 divisible by 8? (Yes/No)", a: "Yes" },
              { q: "Is 1364 divisible by 4? (Yes/No)", a: "Yes" }
            ]
          },
          {
            id: "3.1.3",
            name: "Divisibility by 7 and 11",
            trick: "<strong>Trick for 11: Alternating digit sum. Trick for 7: Remove last digit × 2 from rest.</strong><ul><li><em>Divisibility by 11:</em> Alternating digit sum (subtract and add from right) must be divisible by 11 (including 0).</li><li>Example: 2728 → 8-2+7-2=11 → divisible by 11. <strong>Yes</strong></li><li>Example: 1364 → 4-6+3-1=0 → divisible by 11. <strong>Yes</strong></li><li><em>Divisibility by 7:</em> Double the last digit, subtract from the rest; repeat.</li><li>Example: 343 → 34 - 2×3 = 34-6 = 28 → 28÷7=4. <strong>Yes</strong></li><li>Example: 259 → 25 - 18 = 7 → Yes. <strong>Yes</strong></li></ul>",
            problems: [
              { q: "Is 2728 divisible by 11? (Yes/No)", a: "Yes" },
              { q: "Is 1364 divisible by 11? (Yes/No)", a: "Yes" },
              { q: "Is 343 divisible by 7? (Yes/No)", a: "Yes" },
              { q: "Is 259 divisible by 7? (Yes/No)", a: "Yes" },
              { q: "Is 3652 divisible by 11? (Yes/No)", a: "Yes" },
              { q: "Is 4851 divisible by 11? (Yes/No)", a: "Yes" },
              { q: "Is 1001 divisible by 7? (Yes/No)", a: "Yes" },
              { q: "Is 2310 divisible by 7? (Yes/No)", a: "Yes" },
              { q: "Is 9867 divisible by 11? (Yes/No)", a: "No" },
              { q: "Is 5236 divisible by 11? (Yes/No)", a: "No" },
              { q: "Is 896 divisible by 7? (Yes/No)", a: "Yes" },
              { q: "Is 5082 divisible by 11? (Yes/No)", a: "Yes" }
            ]
          }
        ]
      },
      {
        id: "3.2",
        name: "Remainder Problems",
        categories: [
          {
            id: "3.2.1",
            name: "Remainder when Dividing by 9",
            trick: "<strong>Trick: The remainder when N is divided by 9 equals the digit sum of N (mod 9).</strong><ul><li>Add the digits. If sum ≥ 9, add digits again (or subtract 9).</li><li>Example: 247 → 2+4+7=13 → 1+3=4 → remainder is <strong>4</strong></li><li>Example: 1234 → 1+2+3+4=10 → 1+0=1 → remainder is <strong>1</strong></li><li>Example: 9999 → 9+9+9+9=36 → 3+6=9 → 9 mod 9 = 0 → remainder is <strong>0</strong></li><li>Shortcut: just sum all digits, then subtract 9 as many times as needed, or compute mod 9 of the sum.</li></ul>",
            problems: [
              { q: "What is the remainder when 247 is divided by 9?", a: 4 },
              { q: "What is the remainder when 1234 is divided by 9?", a: 1 },
              { q: "What is the remainder when 5678 is divided by 9?", a: 8 },
              { q: "What is the remainder when 999 is divided by 9?", a: 0 },
              { q: "What is the remainder when 3456 is divided by 9?", a: 0 },
              { q: "What is the remainder when 1000 is divided by 9?", a: 1 },
              { q: "What is the remainder when 7654 is divided by 9?", a: 4 },
              { q: "What is the remainder when 2345 is divided by 9?", a: 5 },
              { q: "What is the remainder when 8888 is divided by 9?", a: 5 },
              { q: "What is the remainder when 12345 is divided by 9?", a: 6 },
              { q: "What is the remainder when 100 is divided by 9?", a: 1 },
              { q: "What is the remainder when 999999 is divided by 9?", a: 0 }
            ]
          },
          {
            id: "3.2.2",
            name: "Remainder when Dividing by 4 and 8",
            trick: "<strong>Trick: Remainder when dividing by 4 is found from the last two digits; by 8 from the last three digits.</strong><ul><li>For mod 4: take the last two digits and find their remainder when divided by 4.</li><li>Example: 3726 mod 4 → 26 mod 4 = 2 → remainder <strong>2</strong></li><li>For mod 8: take the last three digits.</li><li>Example: 47384 mod 8 → 384 mod 8 = 0 → remainder <strong>0</strong></li><li>Example: 2347 mod 4 → 47 mod 4 = 3 → remainder <strong>3</strong></li><li>Example: 1234 mod 8 → 234 mod 8 = 2 → remainder <strong>2</strong></li></ul>",
            problems: [
              { q: "What is the remainder when 3726 is divided by 4?", a: 2 },
              { q: "What is the remainder when 2347 is divided by 4?", a: 3 },
              { q: "What is the remainder when 5831 is divided by 4?", a: 3 },
              { q: "What is the remainder when 6412 is divided by 4?", a: 0 },
              { q: "What is the remainder when 47384 is divided by 8?", a: 0 },
              { q: "What is the remainder when 1234 is divided by 8?", a: 2 },
              { q: "What is the remainder when 5673 is divided by 8?", a: 1 },
              { q: "What is the remainder when 9100 is divided by 8?", a: 4 },
              { q: "What is the remainder when 7342 is divided by 4?", a: 2 },
              { q: "What is the remainder when 3000 is divided by 8?", a: 0 },
              { q: "What is the remainder when 4523 is divided by 4?", a: 3 },
              { q: "What is the remainder when 2856 is divided by 8?", a: 0 }
            ]
          },
          {
            id: "3.2.3",
            name: "Remainder when Dividing by 11",
            trick: "<strong>Trick: Compute the alternating digit sum (right to left) modulo 11.</strong><ul><li>Assign alternating + and - to digits from right: ...−d₄+d₃−d₂+d₁. The result mod 11 is the remainder.</li><li>Example: 3475 mod 11 → 5 - 7 + 4 - 3 = -1 ≡ 10 mod 11 → remainder <strong>10</strong></li><li>Example: 1364 mod 11 → 4 - 6 + 3 - 1 = 0 → remainder <strong>0</strong></li><li>If the alternating sum is negative, add 11 to get the positive remainder.</li><li>Example: 2345 mod 11 → 5 - 4 + 3 - 2 = 2 → remainder <strong>2</strong></li></ul>",
            problems: [
              { q: "What is the remainder when 1364 is divided by 11?", a: 0 },
              { q: "What is the remainder when 2345 is divided by 11?", a: 2 },
              { q: "What is the remainder when 100 is divided by 11?", a: 1 },
              { q: "What is the remainder when 1000 is divided by 11?", a: 10 },
              { q: "What is the remainder when 3476 is divided by 11?", a: 0 },
              { q: "What is the remainder when 5678 is divided by 11?", a: 2 },
              { q: "What is the remainder when 121 is divided by 11?", a: 0 },
              { q: "What is the remainder when 987 is divided by 11?", a: 9 },
              { q: "What is the remainder when 2728 is divided by 11?", a: 0 },
              { q: "What is the remainder when 4329 is divided by 11?", a: 9 },
              { q: "What is the remainder when 10000 is divided by 11?", a: 1 },
              { q: "What is the remainder when 8547 is divided by 11?", a: 3 }
            ]
          }
        ]
      },
      {
        id: "3.3",
        name: "Fraction and Decimal Division",
        categories: [
          {
            id: "3.3.1",
            name: "Dividing by 5, 25, 125",
            trick: "<strong>Trick: Multiply by 2 and divide by 10 (for ÷5); multiply by 4 and divide by 100 (for ÷25); multiply by 8 and divide by 1000 (for ÷125).</strong><ul><li>Dividing by 5: double and move decimal left one place. Example: 360 ÷ 5 = 720 ÷ 10 = <strong>72</strong></li><li>Dividing by 25: multiply by 4 and divide by 100. Example: 1350 ÷ 25 = 5400 ÷ 100 = <strong>54</strong></li><li>Dividing by 125: multiply by 8 and divide by 1000. Example: 3000 ÷ 125 = 24000 ÷ 1000 = <strong>24</strong></li><li>These work because 5 = 10/2, 25 = 100/4, 125 = 1000/8.</li></ul>",
            problems: [
              { q: "360 ÷ 5 = ___", a: 72 },
              { q: "485 ÷ 5 = ___", a: 97 },
              { q: "1350 ÷ 25 = ___", a: 54 },
              { q: "2275 ÷ 25 = ___", a: 91 },
              { q: "3000 ÷ 125 = ___", a: 24 },
              { q: "875 ÷ 125 = ___", a: 7 },
              { q: "4500 ÷ 5 = ___", a: 900 },
              { q: "6750 ÷ 25 = ___", a: 270 },
              { q: "5000 ÷ 125 = ___", a: 40 },
              { q: "2345 ÷ 5 = ___", a: 469 },
              { q: "7800 ÷ 25 = ___", a: 312 },
              { q: "1250 ÷ 125 = ___", a: 10 }
            ]
          },
          {
            id: "3.3.2",
            name: "Repeating Decimals",
            trick: "<strong>Trick: Memorize key fractions and their repeating decimal equivalents.</strong><ul><li>1/3 = 0.333... = 0.<span style='text-decoration:overline'>3</span></li><li>1/6 = 0.1666... = 0.1<span style='text-decoration:overline'>6</span></li><li>1/7 = 0.<span style='text-decoration:overline'>142857</span> (cycle of 6 digits)</li><li>1/9 = 0.<span style='text-decoration:overline'>1</span></li><li>1/11 = 0.<span style='text-decoration:overline'>09</span></li><li>For 1/N where N divides 10^k - 1, the repeating block has k digits.</li><li>Example: What is 5/9 as a decimal? → 0.<span style='text-decoration:overline'>5</span> = <strong>0.555...</strong></li><li>Example: 2/11 = 2 × 0.090909... = <strong>0.1818...</strong></li></ul>",
            problems: [
              { q: "What is 1/3 as a repeating decimal?", a: "0.333..." },
              { q: "What is 1/9 as a repeating decimal?", a: "0.111..." },
              { q: "What is 1/6 as a repeating decimal?", a: "0.1666..." },
              { q: "What is 1/11 as a repeating decimal?", a: "0.0909..." },
              { q: "What is 2/3 as a repeating decimal?", a: "0.666..." },
              { q: "What is 5/9 as a repeating decimal?", a: "0.555..." },
              { q: "What is 4/9 as a repeating decimal?", a: "0.444..." },
              { q: "What is 1/7 as a repeating decimal (6-digit block)?", a: "0.142857..." },
              { q: "What is 2/11 as a repeating decimal?", a: "0.1818..." },
              { q: "What is 3/11 as a repeating decimal?", a: "0.2727..." },
              { q: "What is 7/9 as a repeating decimal?", a: "0.777..." },
              { q: "What fraction equals 0.363636...?", a: "4/11" }
            ]
          },
          {
            id: "3.3.3",
            name: "Converting Repeating Decimals to Fractions",
            trick: "<strong>Trick: .aaa... = a/9; .abab... = ab/99; .abbb... = (ab−a)/90; .abcbc... = (abc−a)/990.</strong><ul><li>Form .aaaa... (one repeating digit): fraction = a/9. Example: 0.777... = 7/9.</li><li>Form .ababab... (two repeating digits): fraction = ab/99. Example: 0.363636... = 36/99 = 4/11.</li><li>Form .abbbb... (one fixed, one repeating): fraction = (ab−a)/90. Example: 0.1666... = (16−1)/90 = 15/90 = 1/6.</li><li>Form .abcbcbc... (two repeating, one fixed): fraction = (abc−a)/990.</li><li>Example: 0.0909... = 9/99 = 1/11.</li></ul>",
            problems: [
              { q: "What fraction equals 0.777...?", a: "7/9" },
              { q: "What fraction equals 0.1666...?", a: "1/6" },
              { q: "What fraction equals 0.1212...?", a: "4/33" },
              { q: "What fraction equals 0.0909...?", a: "1/11" },
              { q: "What fraction equals 0.3333...?", a: "1/3" },
              { q: "What fraction equals 0.8333...?", a: "5/6" },
              { q: "What fraction equals 0.272727...?", a: "3/11" },
              { q: "What fraction equals 0.4166...?", a: "5/12" },
              { q: "What fraction equals 0.142857...?", a: "1/7" },
              { q: "What fraction equals 0.5454...?", a: "6/11" },
              { q: "What fraction equals 0.0833...?", a: "1/12" },
              { q: "What fraction equals 0.16666...?", a: "1/6" }
            ]
          }
        ]
      },
      {
        id: "3.4",
        name: "Mental Division Techniques",
        categories: [
          {
            id: "3.4.1",
            name: "Dividing by 9 — Running Sum Method",
            trick: "<strong>Trick: Divide N by 9 by accumulating a running sum of digits left to right. Final sum mod 9 is the remainder.</strong><ul><li>Shortcut: the digit sum of N gives N mod 9. So 9 divides N iff sum of digits is divisible by 9.</li><li>For the quotient: N ÷ 9 ≈ N/9. For exact value, just divide normally if needed.</li><li>Example: 153 ÷ 9 = 17 (check: 1+5+3=9 → divisible by 9).</li><li>Example: 2376 ÷ 9: 2+3+7+6=18 → divisible by 9 → quotient 264.</li><li>Any number is divisible by 9 iff its digit sum is divisible by 9.</li></ul>",
            problems: [
              { q: "153 ÷ 9 = ___", a: 17 },
              { q: "207 ÷ 9 = ___", a: 23 },
              { q: "342 ÷ 9 = ___", a: 38 },
              { q: "459 ÷ 9 = ___", a: 51 },
              { q: "567 ÷ 9 = ___", a: 63 },
              { q: "765 ÷ 9 = ___", a: 85 },
              { q: "891 ÷ 9 = ___", a: 99 },
              { q: "1044 ÷ 9 = ___", a: 116 },
              { q: "1233 ÷ 9 = ___", a: 137 },
              { q: "2376 ÷ 9 = ___", a: 264 },
              { q: "What is the remainder when 146 is divided by 9?", a: 2 },
              { q: "4500 ÷ 9 = ___", a: 500 }
            ]
          },
          {
            id: "3.4.2",
            name: "Converting Fractions to Decimals (Special Denominators)",
            trick: "<strong>Trick: Multiply numerator and denominator to make denominator a power of 10.</strong><ul><li>Denominator 4: ×25 → 100. Example: 3/4 = 75/100 = <strong>0.75</strong>.</li><li>Denominator 8: ×125 → 1000. Example: 3/8 = 375/1000 = <strong>0.375</strong>.</li><li>Denominator 40: ×25 → 1000. Example: 7/40 = 175/1000 = <strong>0.175</strong>.</li><li>Denominator 20: ×5 → 100. Example: 9/20 = 45/100 = <strong>0.45</strong>.</li><li>Denominator 80: 7/80 → 7×125/10000 = 875/10000 = <strong>0.0875</strong>.</li></ul>",
            problems: [
              { q: "3/4 as a decimal = ___", a: "0.75" },
              { q: "3/8 as a decimal = ___", a: "0.375" },
              { q: "7/40 as a decimal = ___", a: "0.175" },
              { q: "9/20 as a decimal = ___", a: "0.45" },
              { q: "7/80 as a decimal = ___", a: "0.0875" },
              { q: "3/16 as a decimal = ___", a: "0.1875" },
              { q: "11/40 as a decimal = ___", a: "0.275" },
              { q: "5/8 as a decimal = ___", a: "0.625" },
              { q: "13/20 as a decimal = ___", a: "0.65" },
              { q: "7/8 as a decimal = ___", a: "0.875" },
              { q: "3/40 as a decimal = ___", a: "0.075" },
              { q: "11/80 as a decimal = ___", a: "0.1375" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "4",
    name: "Fractions, Decimals, and Percents",
    subtopics: [
      {
        id: "4.1",
        name: "Fraction Operations",
        categories: [
          {
            id: "4.1.1",
            name: "Adding and Subtracting Fractions",
            trick: "<strong>Trick: Find the LCM of denominators quickly, then adjust numerators.</strong><ul><li>For fractions with small denominators, find the LCM mentally.</li><li>Example: 1/4 + 1/6 → LCM(4,6)=12 → 3/12 + 2/12 = <strong>5/12</strong></li><li>Cross-multiply shortcut for two fractions: a/b + c/d = (ad+bc)/(bd), then simplify.</li><li>Example: 2/3 + 3/5 → (10+9)/15 = 19/15 = <strong>1 4/15</strong></li><li>Subtracting: 3/4 - 1/3 → (9-4)/12 = <strong>5/12</strong></li><li>Always simplify the final answer to lowest terms.</li></ul>",
            problems: [
              { q: "1/4 + 1/6 = ___", a: "5/12" },
              { q: "2/3 + 3/5 = ___", a: "19/15" },
              { q: "3/4 - 1/3 = ___", a: "5/12" },
              { q: "1/2 + 1/3 + 1/6 = ___", a: 1 },
              { q: "5/6 - 1/4 = ___", a: "7/12" },
              { q: "2/5 + 3/10 = ___", a: "7/10" },
              { q: "7/8 - 1/4 = ___", a: "5/8" },
              { q: "1/3 + 1/4 + 1/6 = ___", a: "3/4" },
              { q: "5/12 + 1/4 = ___", a: "2/3" },
              { q: "3/7 + 2/7 = ___", a: "5/7" },
              { q: "11/12 - 2/3 = ___", a: "3/12" },
              { q: "5/9 + 1/3 = ___", a: "8/9" }
            ]
          },
          {
            id: "4.1.2",
            name: "Multiplying Fractions",
            trick: "<strong>Trick: Cross-cancel before multiplying to keep numbers small.</strong><ul><li>Cross-cancel: reduce any numerator with any denominator diagonally before multiplying.</li><li>Example: (4/9) × (3/8) → cancel 4 and 8 by 4, cancel 3 and 9 by 3 → (1/3) × (1/2) = <strong>1/6</strong></li><li>Example: (5/6) × (12/25) → cancel 5 and 25 by 5, cancel 6 and 12 by 6 → (1/1) × (2/5) = <strong>2/5</strong></li><li>Whole numbers: treat as N/1. Example: 6 × (5/12) → cancel 6 and 12 by 6 → 1 × (5/2) = <strong>5/2</strong></li></ul>",
            problems: [
              { q: "(4/9) × (3/8) = ___", a: "1/6" },
              { q: "(5/6) × (12/25) = ___", a: "2/5" },
              { q: "(2/3) × (9/4) = ___", a: "3/2" },
              { q: "(7/8) × (16/21) = ___", a: "2/3" },
              { q: "(3/5) × (10/9) = ___", a: "2/3" },
              { q: "(1/4) × (8/3) = ___", a: "2/3" },
              { q: "(5/12) × (4/15) = ___", a: "1/9" },
              { q: "(6/7) × (14/9) = ___", a: "4/3" },
              { q: "6 × (5/12) = ___", a: "5/2" },
              { q: "(3/8) × (16/9) = ___", a: "2/3" },
              { q: "(2/5) × (25/6) = ___", a: "5/3" },
              { q: "(4/11) × (33/8) = ___", a: "3/2" }
            ]
          },
          {
            id: "4.1.3",
            name: "Fraction-Decimal-Percent Conversions",
            trick: "<strong>Trick: Memorize the key fraction-decimal-percent equivalents.</strong><ul><li>1/2 = 0.5 = 50%; 1/4 = 0.25 = 25%; 3/4 = 0.75 = 75%</li><li>1/3 ≈ 0.333 = 33.3%; 2/3 ≈ 0.666 = 66.7%</li><li>1/5 = 0.2 = 20%; 2/5 = 0.4 = 40%; 3/5 = 0.6 = 60%; 4/5 = 0.8 = 80%</li><li>1/8 = 0.125 = 12.5%; 3/8 = 0.375 = 37.5%; 5/8 = 0.625 = 62.5%; 7/8 = 0.875 = 87.5%</li><li>To convert a fraction to percent: divide numerator by denominator and multiply by 100.</li></ul>",
            problems: [
              { q: "What is 3/4 as a percent?", a: "75%" },
              { q: "What is 1/8 as a decimal?", a: 0.125 },
              { q: "What is 40% as a fraction in lowest terms?", a: "2/5" },
              { q: "What is 5/8 as a percent?", a: "62.5%" },
              { q: "What is 0.375 as a fraction?", a: "3/8" },
              { q: "What is 1/6 as a percent (to nearest tenth)?", a: "16.7%" },
              { q: "What is 66.7% as a fraction (nearest common fraction)?", a: "2/3" },
              { q: "What is 7/8 as a decimal?", a: 0.875 },
              { q: "What is 0.625 as a fraction in lowest terms?", a: "5/8" },
              { q: "What is 1/3 as a percent (to nearest tenth)?", a: "33.3%" },
              { q: "What is 3/5 as a decimal?", a: 0.6 },
              { q: "What is 12.5% as a fraction?", a: "1/8" }
            ]
          }
        ]
      },
      {
        id: "4.2",
        name: "Percent Problems",
        categories: [
          {
            id: "4.2.1",
            name: "Finding a Percent of a Number",
            trick: "<strong>Trick: Break percents into easy parts (10%, 1%, 5%, 50%).</strong><ul><li>10% of N = N/10. 1% of N = N/100. 5% = half of 10%.</li><li>Example: 35% of 80 → 30%+5% → 24+4 = <strong>28</strong></li><li>Example: 15% of 60 → 10%+5% → 6+3 = <strong>9</strong></li><li>Example: 125% of 48 → 100%+25% → 48+12 = <strong>60</strong></li><li>Multiply method: x% of N = (x × N) ÷ 100. Choose whichever is simpler.</li><li>Example: 7% of 300 → 7 × 3 = <strong>21</strong></li></ul>",
            problems: [
              { q: "15% of 60 = ___", a: 9 },
              { q: "35% of 80 = ___", a: 28 },
              { q: "7% of 300 = ___", a: 21 },
              { q: "25% of 148 = ___", a: 37 },
              { q: "12% of 250 = ___", a: 30 },
              { q: "40% of 75 = ___", a: 30 },
              { q: "125% of 48 = ___", a: 60 },
              { q: "18% of 200 = ___", a: 36 },
              { q: "6% of 450 = ___", a: 27 },
              { q: "75% of 84 = ___", a: 63 },
              { q: "30% of 130 = ___", a: 39 },
              { q: "8% of 375 = ___", a: 30 }
            ]
          },
          {
            id: "4.2.2",
            name: "Percent Increase and Decrease",
            trick: "<strong>Trick: Multiply by (1 + rate) for increase or (1 - rate) for decrease.</strong><ul><li>Increase by r%: multiply by (100+r)/100 or (1 + r/100).</li><li>Decrease by r%: multiply by (100-r)/100 or (1 - r/100).</li><li>Example: $80 increased by 25% → 80 × 1.25 = <strong>$100</strong></li><li>Example: $120 decreased by 15% → 120 × 0.85 = <strong>$102</strong></li><li>Percent change = (new - old)/old × 100%</li><li>Example: from 40 to 50 → change = 10, 10/40 = 0.25 = <strong>25% increase</strong></li></ul>",
            problems: [
              { q: "What is $80 increased by 25%?", a: 100 },
              { q: "What is $120 decreased by 15%?", a: 102 },
              { q: "A price goes from 40 to 50. What is the percent increase?", a: "25%" },
              { q: "What is 200 increased by 30%?", a: 260 },
              { q: "What is 150 decreased by 20%?", a: 120 },
              { q: "A price drops from 80 to 60. What is the percent decrease?", a: "25%" },
              { q: "What is 500 increased by 8%?", a: 540 },
              { q: "What is 400 decreased by 35%?", a: 260 },
              { q: "A quantity goes from 50 to 75. What is the percent increase?", a: "50%" },
              { q: "What is 90 increased by 10%?", a: 99 },
              { q: "What is 600 decreased by 12%?", a: 528 },
              { q: "A value drops from 200 to 150. What is the percent decrease?", a: "25%" }
            ]
          },
          {
            id: "4.2.3",
            name: "Reverse Percent Problems",
            trick: "<strong>Trick: If N is X% of some unknown, the unknown = N ÷ (X/100) = N × 100/X.</strong><ul><li>Set up: part = percent × whole → whole = part ÷ percent (as decimal).</li><li>Example: 15 is 25% of what number? → 15 ÷ 0.25 = 15 × 4 = <strong>60</strong></li><li>Example: 36 is 40% of what number? → 36 ÷ 0.4 = 36 × 2.5 = <strong>90</strong></li><li>Example: What percent of 80 is 20? → 20/80 = 0.25 = <strong>25%</strong></li><li>Example: 42 is 60% of what? → 42/0.6 = 420/6 = <strong>70</strong></li></ul>",
            problems: [
              { q: "15 is 25% of what number?", a: 60 },
              { q: "36 is 40% of what number?", a: 90 },
              { q: "What percent of 80 is 20?", a: "25%" },
              { q: "42 is 60% of what number?", a: 70 },
              { q: "What percent of 50 is 35?", a: "70%" },
              { q: "18 is 30% of what number?", a: 60 },
              { q: "56 is 70% of what number?", a: 80 },
              { q: "What percent of 120 is 30?", a: "25%" },
              { q: "24 is 75% of what number?", a: 32 },
              { q: "What percent of 200 is 45?", a: "22.5%" },
              { q: "33 is 55% of what number?", a: 60 },
              { q: "What percent of 64 is 16?", a: "25%" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "5",
    name: "Number Theory",
    subtopics: [
      {
        id: "5.1",
        name: "Primes and Factors",
        categories: [
          {
            id: "5.1.1",
            name: "Prime Numbers and Primality",
            trick: "<strong>Trick: To test primality, check divisibility by all primes up to the square root of the number.</strong><ul><li>Primes up to 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.</li><li>To test if N is prime: check if any prime ≤ √N divides N.</li><li>Example: Is 97 prime? √97 ≈ 9.8 → check 2,3,5,7 → none divide 97 → <strong>Yes, prime</strong></li><li>Example: Is 91 prime? → 91 = 7 × 13 → <strong>No, composite</strong></li><li>Memorize: 2, 3, 5, 7, 11, 13 are prime. 49=7², 51=3×17, 57=3×19, 91=7×13 are composite.</li></ul>",
            problems: [
              { q: "Is 97 a prime number? (Yes/No)", a: "Yes" },
              { q: "Is 91 a prime number? (Yes/No)", a: "No" },
              { q: "Is 101 a prime number? (Yes/No)", a: "Yes" },
              { q: "Is 51 a prime number? (Yes/No)", a: "No" },
              { q: "What is the 10th prime number?", a: 29 },
              { q: "How many prime numbers are less than 20?", a: 8 },
              { q: "Is 143 a prime number? (Yes/No)", a: "No" },
              { q: "What are the prime factors of 60?", a: "2, 3, 5" },
              { q: "Is 127 a prime number? (Yes/No)", a: "Yes" },
              { q: "What is the largest prime less than 50?", a: 47 },
              { q: "Is 221 a prime number? (Yes/No)", a: "No" },
              { q: "How many prime numbers are between 10 and 30?", a: 6 }
            ]
          },
          {
            id: "5.1.2",
            name: "GCD (Greatest Common Divisor)",
            trick: "<strong>Trick: Use the Euclidean Algorithm — repeatedly apply: GCD(a,b) = GCD(b, a mod b).</strong><ul><li>Step 1: Divide the larger by the smaller; take the remainder.</li><li>Step 2: Replace (a,b) with (b, remainder). Repeat until remainder = 0.</li><li>Example: GCD(48, 18) → 48=2×18+12 → GCD(18,12) → 18=1×12+6 → GCD(12,6) → 12=2×6+0 → <strong>GCD=6</strong></li><li>Shortcut: for two numbers, factor them if small and find common factors.</li><li>Example: GCD(72, 60) → 72=8×9, 60=4×15 → common: 4×3=12 → <strong>GCD=12</strong></li></ul>",
            problems: [
              { q: "GCD(48, 18) = ___", a: 6 },
              { q: "GCD(72, 60) = ___", a: 12 },
              { q: "GCD(100, 75) = ___", a: 25 },
              { q: "GCD(56, 42) = ___", a: 14 },
              { q: "GCD(90, 36) = ___", a: 18 },
              { q: "GCD(84, 35) = ___", a: 7 },
              { q: "GCD(120, 80) = ___", a: 40 },
              { q: "GCD(45, 30) = ___", a: 15 },
              { q: "GCD(66, 44) = ___", a: 22 },
              { q: "GCD(108, 72) = ___", a: 36 },
              { q: "GCD(52, 39) = ___", a: 13 },
              { q: "GCD(96, 64) = ___", a: 32 }
            ]
          },
          {
            id: "5.1.3",
            name: "LCM (Least Common Multiple)",
            trick: "<strong>Trick: LCM(a,b) = (a × b) ÷ GCD(a,b).</strong><ul><li>First find the GCD, then divide the product by it.</li><li>Example: LCM(12, 8) → GCD=4 → 12×8÷4 = 96÷4 = <strong>24</strong></li><li>Example: LCM(15, 25) → GCD=5 → 15×25÷5 = 375÷5 = <strong>75</strong></li><li>Alternative: LCM from prime factorizations — take highest power of each prime.</li><li>Example: LCM(12, 18) → 12=2²×3, 18=2×3² → LCM=2²×3²=4×9=<strong>36</strong></li></ul>",
            problems: [
              { q: "LCM(12, 8) = ___", a: 24 },
              { q: "LCM(15, 25) = ___", a: 75 },
              { q: "LCM(12, 18) = ___", a: 36 },
              { q: "LCM(6, 10) = ___", a: 30 },
              { q: "LCM(4, 6, 8) = ___", a: 24 },
              { q: "LCM(9, 12) = ___", a: 36 },
              { q: "LCM(7, 11) = ___", a: 77 },
              { q: "LCM(14, 21) = ___", a: 42 },
              { q: "LCM(10, 15, 20) = ___", a: 60 },
              { q: "LCM(8, 12) = ___", a: 24 },
              { q: "LCM(20, 30) = ___", a: 60 },
              { q: "LCM(16, 24) = ___", a: 48 }
            ]
          },
          {
            id: "5.1.4",
            name: "Number of Divisors (Factors)",
            trick: "<strong>Trick: Write the prime factorization N = p₁^a × p₂^b × ..., then number of divisors = (a+1)(b+1)...</strong><ul><li>Step 1: fully factor the number into primes.</li><li>Step 2: add 1 to each exponent, then multiply those results together.</li><li>Example: 12 = 2² × 3¹ → (2+1)(1+1) = 3×2 = <strong>6 divisors</strong> (1,2,3,4,6,12).</li><li>Example: 36 = 2² × 3² → (3)(3) = <strong>9 divisors</strong>.</li><li>Example: 100 = 2² × 5² → (3)(3) = <strong>9 divisors</strong>.</li><li>A perfect square always has an odd number of divisors.</li></ul>",
            problems: [
              { q: "How many divisors does 12 have?", a: 6 },
              { q: "How many divisors does 36 have?", a: 9 },
              { q: "How many divisors does 100 have?", a: 9 },
              { q: "How many divisors does 48 have?", a: 10 },
              { q: "How many divisors does 64 have?", a: 7 },
              { q: "How many divisors does 30 have?", a: 8 },
              { q: "How many divisors does 72 have?", a: 12 },
              { q: "How many divisors does 24 have?", a: 8 },
              { q: "How many divisors does 81 have?", a: 5 },
              { q: "How many divisors does 120 have?", a: 16 },
              { q: "How many divisors does 50 have?", a: 6 },
              { q: "Does 144 have an odd or even number of divisors?", a: "odd" }
            ]
          }
        ]
      },
      {
        id: "5.2",
        name: "Special Number Properties",
        categories: [
          {
            id: "5.2.1",
            name: "Perfect Squares and Cubes",
            trick: "<strong>Trick: Memorize perfect squares to 20² and perfect cubes to 10³.</strong><ul><li>Squares: 1,4,9,16,25,36,49,64,81,100,121,144,169,196,225,256,289,324,361,400.</li><li>Cubes: 1,8,27,64,125,216,343,512,729,1000.</li><li>A perfect square ends in 0,1,4,5,6,9 (never 2,3,7,8).</li><li>A perfect cube can end in any digit; notice cubing preserves the units digit (1→1, 2→8, 3→7, 4→4, 5→5, 6→6, 7→3, 8→2, 9→9, 0→0).</li><li>Example: Is 784 a perfect square? √784 = 28. 28²=784. <strong>Yes</strong>.</li></ul>",
            problems: [
              { q: "What is 13²?", a: 169 },
              { q: "What is 17²?", a: 289 },
              { q: "What is 7³?", a: 343 },
              { q: "What is 9³?", a: 729 },
              { q: "Is 225 a perfect square? (Yes/No)", a: "Yes" },
              { q: "Is 196 a perfect square? (Yes/No)", a: "Yes" },
              { q: "What is √441?", a: 21 },
              { q: "What is the cube root of 512?", a: 8 },
              { q: "Is 1024 a perfect square? (Yes/No)", a: "Yes" },
              { q: "What is 14²?", a: 196 },
              { q: "What is 6³?", a: 216 },
              { q: "Is 343 a perfect cube? (Yes/No)", a: "Yes" }
            ]
          },
          {
            id: "5.2.2",
            name: "Fibonacci Numbers and Properties",
            trick: "<strong>Trick: Memorize the Fibonacci sequence and key identities.</strong><ul><li>Fibonacci: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, ...</li><li>Each term = sum of the two preceding terms.</li><li>Every 3rd Fibonacci number is even; every 4th is divisible by 3; every 5th is divisible by 5.</li><li>The sum of first N Fibonacci numbers = F(N+2) - 1.</li><li>Example: 1+1+2+3+5+8 = F(8)-1 = 21-1 = <strong>20</strong></li><li>F(n)² - F(n-1)×F(n+1) = (-1)^(n+1) (Cassini\'s identity).</li></ul>",
            problems: [
              { q: "What is the 8th Fibonacci number?", a: 21 },
              { q: "What is the 10th Fibonacci number?", a: 55 },
              { q: "What is the 12th Fibonacci number?", a: 144 },
              { q: "1 + 1 + 2 + 3 + 5 + 8 = ___", a: 20 },
              { q: "What is the 7th Fibonacci number?", a: 13 },
              { q: "What is the sum of the first 8 Fibonacci numbers?", a: 54 },
              { q: "Which Fibonacci number comes after 89?", a: 144 },
              { q: "Is every 3rd Fibonacci number even? (Yes/No)", a: "Yes" },
              { q: "What is the 15th Fibonacci number?", a: 610 },
              { q: "What is the 6th Fibonacci number?", a: 8 },
              { q: "What is F(9) in the Fibonacci sequence?", a: 34 },
              { q: "What is F(11) in the Fibonacci sequence?", a: 89 }
            ]
          },
          {
            id: "5.2.3",
            name: "Pythagorean Triples",
            trick: "<strong>Trick: Memorize common triples and how to generate new ones.</strong><ul><li>Primitive triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25), (20,21,29).</li><li>Multiples work too: (6,8,10), (9,12,15), (5,12,13)×2=(10,24,26).</li><li>Generator: for m > n > 0, a = m²-n², b = 2mn, c = m²+n². Example: m=2,n=1 → 3,4,5.</li><li>Quick check: a²+b² = c²? For (8,15,17): 64+225=289=17². <strong>Yes</strong>.</li><li>If you know two sides, the third is fixed. Example: legs 5 and 12 → hypotenuse = <strong>13</strong>.</li></ul>",
            problems: [
              { q: "A right triangle has legs 3 and 4. What is the hypotenuse?", a: 5 },
              { q: "A right triangle has legs 5 and 12. What is the hypotenuse?", a: 13 },
              { q: "A right triangle has legs 8 and 15. What is the hypotenuse?", a: 17 },
              { q: "A right triangle has legs 7 and 24. What is the hypotenuse?", a: 25 },
              { q: "A right triangle has legs 9 and 12. What is the hypotenuse?", a: 15 },
              { q: "A right triangle has legs 6 and 8. What is the hypotenuse?", a: 10 },
              { q: "A right triangle has hypotenuse 13 and one leg 5. What is the other leg?", a: 12 },
              { q: "A right triangle has legs 20 and 21. What is the hypotenuse?", a: 29 },
              { q: "A right triangle has hypotenuse 25 and one leg 7. What is the other leg?", a: 24 },
              { q: "A right triangle has legs 10 and 24. What is the hypotenuse?", a: 26 },
              { q: "A right triangle has legs 15 and 20. What is the hypotenuse?", a: 25 },
              { q: "A right triangle has legs 9 and 40. What is the hypotenuse?", a: 41 }
            ]
          },
          {
            id: "5.2.4",
            name: "Triangular Numbers",
            trick: "<strong>Trick: The Nth triangular number is N(N+1)/2.</strong><ul><li>Triangular numbers: 1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 66, 78, 91, 105, ...</li><li>They count dots arranged in triangles: T₁=1, T₂=3, T₃=6, T₄=10, ...</li><li>Consecutive pair sum: Tₙ + Tₙ₋₁ = n². So T₄ + T₃ = 16 = 4².</li><li>Example: What is the 8th triangular number? → 8×9/2 = <strong>36</strong>.</li><li>Example: Is 91 triangular? → N(N+1)/2 = 91 → N²+N−182 = 0 → N=13. Yes: 13×14/2 = 91.</li></ul>",
            problems: [
              { q: "What is the 5th triangular number?", a: 15 },
              { q: "What is the 8th triangular number?", a: 36 },
              { q: "What is the 10th triangular number?", a: 55 },
              { q: "What is the 12th triangular number?", a: 78 },
              { q: "Is 91 a triangular number? (Yes/No)", a: "Yes" },
              { q: "What is the 7th triangular number?", a: 28 },
              { q: "What is the 15th triangular number?", a: 120 },
              { q: "What is the sum of the first 6 triangular numbers?", a: 56 },
              { q: "What is the 20th triangular number?", a: 210 },
              { q: "What is the 4th triangular number?", a: 10 },
              { q: "Is 100 a triangular number? (Yes/No)", a: "No" },
              { q: "What is the 9th triangular number?", a: 45 }
            ]
          }
        ]
      },
      {
        id: "5.3",
        name: "Roman Numerals",
        categories: [
          {
            id: "5.3.1",
            name: "Reading Roman Numerals",
            trick: "<strong>Trick: I=1, V=5, X=10, L=50, C=100, D=500, M=1000. Subtract when smaller precedes larger.</strong><ul><li>Add values left to right, BUT if a smaller numeral precedes a larger one, subtract it.</li><li>IV = 5−1 = 4; IX = 10−1 = 9; XL = 50−10 = 40; XC = 90; CD = 400; CM = 900.</li><li>Example: XIV = 10+4 = <strong>14</strong>; XLII = 40+2 = <strong>42</strong>.</li><li>Example: MCMXCIX = 1000+900+90+9 = <strong>1999</strong>.</li><li>Always process left to right, checking for subtractive pairs first.</li></ul>",
            problems: [
              { q: "What is XIV in Arabic numerals?", a: 14 },
              { q: "What is XLII in Arabic numerals?", a: 42 },
              { q: "What is XCIX in Arabic numerals?", a: 99 },
              { q: "What is CDXLIV in Arabic numerals?", a: 444 },
              { q: "What is MCMXCIX in Arabic numerals?", a: 1999 },
              { q: "What is LXXVII in Arabic numerals?", a: 77 },
              { q: "What is MMXXVI in Arabic numerals?", a: 2026 },
              { q: "What is DCCXLVIII in Arabic numerals?", a: 748 },
              { q: "What is MMMCMXLV in Arabic numerals?", a: 3945 },
              { q: "What is CXLVI in Arabic numerals?", a: 146 },
              { q: "What is MMMDCCCLXXXVIII in Arabic numerals?", a: 3888 },
              { q: "What is IX + XL in Arabic numerals?", a: 49 }
            ]
          },
          {
            id: "5.3.2",
            name: "Writing Roman Numerals",
            trick: "<strong>Trick: Work from largest to smallest denominations, using subtractive notation for 4s and 9s.</strong><ul><li>Key values to use: M(1000), CM(900), D(500), CD(400), C(100), XC(90), L(50), XL(40), X(10), IX(9), V(5), IV(4), I(1).</li><li>Subtract the largest value that fits, repeat.</li><li>Example: 2024 → MM+XXIV → <strong>MMXXIV</strong>.</li><li>Example: 399 → CCCXCIX = 300+90+9 → <strong>CCCXCIX</strong>.</li><li>No symbol repeats more than 3 times in a row.</li></ul>",
            problems: [
              { q: "Write 14 in Roman numerals.", a: "XIV" },
              { q: "Write 42 in Roman numerals.", a: "XLII" },
              { q: "Write 99 in Roman numerals.", a: "XCIX" },
              { q: "Write 2024 in Roman numerals.", a: "MMXXIV" },
              { q: "Write 1776 in Roman numerals.", a: "MDCCLXXVI" },
              { q: "Write 444 in Roman numerals.", a: "CDXLIV" },
              { q: "Write 9 in Roman numerals.", a: "IX" },
              { q: "Write 400 in Roman numerals.", a: "CD" },
              { q: "Write 1990 in Roman numerals.", a: "MCMXC" },
              { q: "Write 77 in Roman numerals.", a: "LXXVII" },
              { q: "Write 3999 in Roman numerals.", a: "MMMCMXCIX" },
              { q: "Write 58 in Roman numerals.", a: "LVIII" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "6",
    name: "Geometry",
    subtopics: [
      {
        id: "6.1",
        name: "Area and Perimeter",
        categories: [
          {
            id: "6.1.1",
            name: "Triangles (Area and Perimeter)",
            trick: "<strong>Trick: Area of triangle = (1/2) × base × height. For right triangles, the legs are base and height.</strong><ul><li>Area = ½bh. Always identify the base and the corresponding height.</li><li>For equilateral triangle with side s: Area = (s²√3)/4 ≈ 0.433s².</li><li>Example: Triangle with base 14 and height 9 → Area = ½ × 14 × 9 = <strong>63</strong></li><li>Perimeter = sum of all three sides.</li><li>Heron\'s formula for scalene: if a,b,c are sides and s=(a+b+c)/2, Area=√(s(s-a)(s-b)(s-c)).</li></ul>",
            problems: [
              { q: "A triangle has base 14 and height 9. What is its area?", a: 63 },
              { q: "A triangle has base 20 and height 15. What is its area?", a: 150 },
              { q: "A right triangle has legs 6 and 8. What is its area?", a: 24 },
              { q: "A triangle has base 12 and height 7. What is its area?", a: 42 },
              { q: "An equilateral triangle has perimeter 36. What is its side length?", a: 12 },
              { q: "A triangle has sides 5, 12, 13. What is its area?", a: 30 },
              { q: "A triangle has base 30 and height 10. What is its area?", a: 150 },
              { q: "A triangle has sides 3, 4, 5. What is its perimeter?", a: 12 },
              { q: "A right triangle has legs 5 and 12. What is its area?", a: 30 },
              { q: "A triangle has base 18 and height 10. What is its area?", a: 90 },
              { q: "An isosceles triangle has two sides of length 10 and base 12. What is its perimeter?", a: 32 },
              { q: "A triangle has base 24 and height 13. What is its area?", a: 156 }
            ]
          },
          {
            id: "6.1.2",
            name: "Quadrilaterals",
            trick: "<strong>Trick: Different formulas for different quads — know them all.</strong><ul><li>Rectangle: Area = l × w; Perimeter = 2(l+w).</li><li>Square: Area = s²; Perimeter = 4s.</li><li>Parallelogram: Area = base × height (NOT side).</li><li>Trapezoid: Area = ½ × (b₁ + b₂) × h.</li><li>Rhombus: Area = ½ × d₁ × d₂ (product of diagonals divided by 2).</li><li>Example: Trapezoid with bases 8 and 14, height 6 → Area = ½(8+14)(6) = ½(22)(6) = <strong>66</strong></li></ul>",
            problems: [
              { q: "A rectangle has length 13 and width 7. What is its area?", a: 91 },
              { q: "A square has side 11. What is its area?", a: 121 },
              { q: "A trapezoid has bases 8 and 14, height 6. What is its area?", a: 66 },
              { q: "A parallelogram has base 15 and height 8. What is its area?", a: 120 },
              { q: "A rectangle has perimeter 48. If its width is 10, what is its length?", a: 14 },
              { q: "A rhombus has diagonals 10 and 24. What is its area?", a: 120 },
              { q: "A trapezoid has bases 5 and 11, height 8. What is its area?", a: 64 },
              { q: "A square has perimeter 52. What is its area?", a: 169 },
              { q: "A parallelogram has base 20 and height 9. What is its area?", a: 180 },
              { q: "A rectangle has length 25 and width 16. What is its area?", a: 400 },
              { q: "A rhombus has diagonals 6 and 8. What is its area?", a: 24 },
              { q: "A trapezoid has parallel sides 7 and 13 and height 10. What is its area?", a: 100 }
            ]
          },
          {
            id: "6.1.3",
            name: "Circles",
            trick: "<strong>Trick: Use π ≈ 22/7 or π ≈ 3.14159. Leave answers in terms of π for exactness.</strong><ul><li>Area = πr²; Circumference = 2πr = πd.</li><li>Example: Circle with radius 7 → Area = 49π; Circumference = 14π.</li><li>Example: Circle with diameter 10 → radius=5 → Area = 25π ≈ 78.54.</li><li>Arc length = (θ/360°) × 2πr for a sector with central angle θ.</li><li>Sector area = (θ/360°) × πr².</li><li>Annulus (ring) area = π(R²-r²) = π(R+r)(R-r).</li></ul>",
            problems: [
              { q: "A circle has radius 7. What is its area in terms of π?", a: "49π" },
              { q: "A circle has radius 7. What is its circumference in terms of π?", a: "14π" },
              { q: "A circle has diameter 10. What is its area in terms of π?", a: "25π" },
              { q: "A circle has circumference 12π. What is its radius?", a: 6 },
              { q: "A circle has area 36π. What is its radius?", a: 6 },
              { q: "A circle has radius 3. What is its area in terms of π?", a: "9π" },
              { q: "A circle has radius 10. What is its circumference in terms of π?", a: "20π" },
              { q: "A semicircle has radius 6. What is its area in terms of π?", a: "18π" },
              { q: "A circle has area 100π. What is its diameter?", a: 20 },
              { q: "A circle has radius 5. What is its circumference using π ≈ 3.14?", a: "31.4" },
              { q: "A quarter circle has radius 8. What is its area in terms of π?", a: "16π" },
              { q: "Two concentric circles have radii 5 and 3. What is the area of the ring in terms of π?", a: "16π" }
            ]
          }
        ]
      },
      {
        id: "6.2",
        name: "Volume and Surface Area",
        categories: [
          {
            id: "6.2.1",
            name: "Rectangular Prisms",
            trick: "<strong>Trick: Volume = l × w × h; Surface Area = 2(lw + lh + wh).</strong><ul><li>Volume: multiply all three dimensions.</li><li>Surface Area: there are 3 pairs of congruent faces.</li><li>Example: Box 4×5×6 → Volume = 120; SA = 2(20+24+30) = 2(74) = <strong>148</strong></li><li>Cube: V = s³; SA = 6s².</li><li>Example: Cube with side 4 → V = 64; SA = 6×16 = <strong>96</strong></li><li>Diagonal of box: d = √(l²+w²+h²) by 3D Pythagorean theorem.</li></ul>",
            problems: [
              { q: "A box is 4×5×6. What is its volume?", a: 120 },
              { q: "A box is 4×5×6. What is its surface area?", a: 148 },
              { q: "A cube has side 4. What is its volume?", a: 64 },
              { q: "A cube has side 4. What is its surface area?", a: 96 },
              { q: "A box is 3×7×10. What is its volume?", a: 210 },
              { q: "A box is 2×4×8. What is its surface area?", a: 112 },
              { q: "A cube has volume 27. What is its side length?", a: 3 },
              { q: "A box is 5×5×5. What is its surface area?", a: 150 },
              { q: "A box is 6×8×10. What is its volume?", a: 480 },
              { q: "A box has dimensions 3×4×5. What is its surface area?", a: 94 },
              { q: "A cube has surface area 54. What is its side length?", a: 3 },
              { q: "A box is 2×3×12. What is its volume?", a: 72 }
            ]
          },
          {
            id: "6.2.2",
            name: "Cylinders",
            trick: "<strong>Trick: Volume = πr²h; Lateral Surface Area = 2πrh; Total SA = 2πrh + 2πr².</strong><ul><li>Volume: find the base area (circle = πr²) then multiply by height.</li><li>Lateral SA: think of unrolling the cylinder → a rectangle with width 2πr and height h.</li><li>Total SA: add two circular bases to lateral SA.</li><li>Example: Cylinder r=3, h=10 → V = π(9)(10) = <strong>90π</strong>; LSA = 2π(3)(10) = <strong>60π</strong>; Total SA = 60π+18π = <strong>78π</strong>.</li></ul>",
            problems: [
              { q: "A cylinder has radius 3 and height 10. What is its volume in terms of π?", a: "90π" },
              { q: "A cylinder has radius 3 and height 10. What is its lateral surface area in terms of π?", a: "60π" },
              { q: "A cylinder has radius 5 and height 4. What is its volume in terms of π?", a: "100π" },
              { q: "A cylinder has radius 2 and height 7. What is its total surface area in terms of π?", a: "36π" },
              { q: "A cylinder has radius 6 and height 5. What is its volume in terms of π?", a: "180π" },
              { q: "A cylinder has radius 4 and height 4. What is its total surface area in terms of π?", a: "64π" },
              { q: "A cylinder has diameter 10 and height 6. What is its volume in terms of π?", a: "150π" },
              { q: "A cylinder has radius 1 and height 10. What is its volume in terms of π?", a: "10π" },
              { q: "A cylinder has radius 3 and height 3. What is its total surface area in terms of π?", a: "18π" },
              { q: "A cylinder has volume 64π and height 4. What is its radius?", a: 4 },
              { q: "A cylinder has radius 7 and height 2. What is its volume in terms of π?", a: "98π" },
              { q: "A cylinder has radius 5 and height 5. What is its lateral surface area in terms of π?", a: "50π" }
            ]
          },
          {
            id: "6.2.3",
            name: "Cones and Spheres",
            trick: "<strong>Trick: Cone Volume = (1/3)πr²h; Sphere Volume = (4/3)πr³; Sphere SA = 4πr².</strong><ul><li>Cone volume is 1/3 of the cylinder with same base and height.</li><li>Slant height of cone: l = √(r²+h²) (Pythagorean theorem).</li><li>Cone lateral SA = πrl where l is slant height.</li><li>Example: Cone r=3, h=4 → l=5 → V = (1/3)π(9)(4) = <strong>12π</strong>; LSA = π(3)(5) = <strong>15π</strong>.</li><li>Example: Sphere r=3 → V = (4/3)π(27) = <strong>36π</strong>; SA = 4π(9) = <strong>36π</strong>.</li></ul>",
            problems: [
              { q: "A cone has radius 3 and height 4. What is its volume in terms of π?", a: "12π" },
              { q: "A sphere has radius 3. What is its volume in terms of π?", a: "36π" },
              { q: "A sphere has radius 3. What is its surface area in terms of π?", a: "36π" },
              { q: "A cone has radius 6 and height 8. What is its volume in terms of π?", a: "96π" },
              { q: "A sphere has radius 6. What is its surface area in terms of π?", a: "144π" },
              { q: "A cone has radius 5 and height 12. What is its slant height?", a: 13 },
              { q: "A sphere has diameter 6. What is its volume in terms of π?", a: "36π" },
              { q: "A cone has radius 3 and height 4. What is its lateral surface area in terms of π?", a: "15π" },
              { q: "A sphere has radius 1. What is its volume in terms of π?", a: "4/3 π" },
              { q: "A cone has radius 9 and height 12. What is its volume in terms of π?", a: "324π" },
              { q: "A sphere has surface area 64π. What is its radius?", a: 4 },
              { q: "A hemisphere has radius 6. What is its volume in terms of π?", a: "144π" }
            ]
          }
        ]
      },
      {
        id: "6.3",
        name: "Polygon Properties",
        categories: [
          {
            id: "6.3.1",
            name: "Interior and Exterior Angles",
            trick: "<strong>Trick: Sum of interior angles = (n−2)×180°. Each exterior angle of a regular n-gon = 360°/n.</strong><ul><li>Sum of interior angles of any n-gon: (n−2) × 180°.</li><li>Each interior angle of a regular n-gon: (n−2)×180° / n.</li><li>Each exterior angle of a regular n-gon: 360° / n.</li><li>Interior + exterior = 180° (supplementary angles).</li><li>Example: Regular hexagon → interior sum = 4×180=720° → each angle = 720/6 = <strong>120°</strong>.</li><li>Example: Regular octagon → each exterior angle = 360/8 = <strong>45°</strong>.</li></ul>",
            problems: [
              { q: "What is the sum of interior angles of a triangle?", a: 180 },
              { q: "What is the sum of interior angles of a quadrilateral?", a: 360 },
              { q: "What is the sum of interior angles of a pentagon?", a: 540 },
              { q: "What is the sum of interior angles of a hexagon?", a: 720 },
              { q: "What is each interior angle of a regular hexagon?", a: 120 },
              { q: "What is each interior angle of a regular pentagon?", a: 108 },
              { q: "What is each exterior angle of a regular octagon?", a: 45 },
              { q: "What is each interior angle of a regular octagon?", a: 135 },
              { q: "What is each exterior angle of a regular 12-gon?", a: 30 },
              { q: "What is the sum of interior angles of a decagon (10 sides)?", a: 1440 },
              { q: "A regular polygon has an interior angle of 150°. How many sides does it have?", a: 12 },
              { q: "A regular polygon has an exterior angle of 40°. How many sides does it have?", a: 9 }
            ]
          },
          {
            id: "6.3.2",
            name: "Number of Diagonals of a Polygon",
            trick: "<strong>Trick: Diagonals = n(n−3)/2, where n is the number of sides.</strong><ul><li>Each vertex connects to (n−3) others by diagonals (not itself or adjacent vertices). Divide by 2 to avoid double-counting.</li><li>Example: Pentagon → 5(5−3)/2 = 5×2/2 = <strong>5 diagonals</strong></li><li>Example: Hexagon → 6×3/2 = <strong>9 diagonals</strong></li><li>Example: Octagon → 8×5/2 = <strong>20 diagonals</strong></li><li>Compare to C(n,2) = n(n−1)/2 total line segments; subtract n sides → C(n,2)−n = n(n−3)/2.</li></ul>",
            problems: [
              { q: "How many diagonals does a pentagon have?", a: 5 },
              { q: "How many diagonals does a hexagon have?", a: 9 },
              { q: "How many diagonals does an octagon have?", a: 20 },
              { q: "How many diagonals does a quadrilateral have?", a: 2 },
              { q: "How many diagonals does a decagon have?", a: 35 },
              { q: "How many diagonals does a heptagon (7 sides) have?", a: 14 },
              { q: "How many diagonals does a 12-gon have?", a: 54 },
              { q: "A polygon has 9 diagonals. How many sides does it have?", a: 6 },
              { q: "How many diagonals does a triangle have?", a: 0 },
              { q: "How many diagonals does a nonagon (9 sides) have?", a: 27 },
              { q: "A polygon has 20 diagonals. How many sides does it have?", a: 8 },
              { q: "How many diagonals does a 15-gon have?", a: 90 }
            ]
          },
          {
            id: "6.3.3",
            name: "Equilateral Triangle Formulas",
            trick: "<strong>Trick: Equilateral triangle with side s: Area = (s²√3)/4; Height = (s√3)/2.</strong><ul><li>Area = s²√3/4 ≈ 0.433 s².</li><li>Height (altitude) = s√3/2.</li><li>Perimeter = 3s.</li><li>Circumradius (R) = s/√3 = s√3/3. Inradius (r) = s/(2√3) = s√3/6.</li><li>Example: Side 6 → Area = 36√3/4 = <strong>9√3</strong>; Height = 3√3.</li><li>Example: Side 10 → Area = 100√3/4 = <strong>25√3</strong>.</li></ul>",
            problems: [
              { q: "An equilateral triangle has side 6. What is its area in simplest radical form?", a: "9√3" },
              { q: "An equilateral triangle has side 10. What is its area in simplest radical form?", a: "25√3" },
              { q: "An equilateral triangle has side 4. What is its height?", a: "2√3" },
              { q: "An equilateral triangle has side 8. What is its height?", a: "4√3" },
              { q: "An equilateral triangle has side 12. What is its area?", a: "36√3" },
              { q: "An equilateral triangle has side 2. What is its area?", a: "√3" },
              { q: "An equilateral triangle has perimeter 18. What is its side?", a: 6 },
              { q: "An equilateral triangle has side 6. What is its perimeter?", a: 18 },
              { q: "An equilateral triangle has side 5. What is its area in simplest radical form?", a: "25√3/4" },
              { q: "An equilateral triangle has height 6√3. What is its side?", a: 12 },
              { q: "An equilateral triangle has side 3. What is its height?", a: "3√3/2" },
              { q: "An equilateral triangle has area 16√3. What is its side?", a: 8 }
            ]
          }
        ]
      },
      {
        id: "6.4",
        name: "Distance Formulas",
        categories: [
          {
            id: "6.4.1",
            name: "Distance from a Point to a Line",
            trick: "<strong>Trick: Distance from (x₀,y₀) to ax+by+c=0 is |ax₀+by₀+c| / √(a²+b²).</strong><ul><li>Write the line in standard form ax+by+c=0.</li><li>Plug in the point: compute |ax₀+by₀+c| then divide by √(a²+b²).</li><li>Example: Distance from (3,4) to 3x+4y−10=0 → |9+16−10|/√(9+16) = 15/5 = <strong>3</strong>.</li><li>Example: Distance from (0,0) to 3x+4y+5=0 → |5|/5 = <strong>1</strong>.</li></ul>",
            problems: [
              { q: "Distance from (3,4) to 3x+4y−10=0 = ___", a: 3 },
              { q: "Distance from (0,0) to 3x+4y+5=0 = ___", a: 1 },
              { q: "Distance from (1,2) to x+y−1=0 = ___", a: "√2" },
              { q: "Distance from (0,0) to 5x+12y−13=0 = ___", a: 1 },
              { q: "Distance from (2,3) to 4x+3y−12=0 = ___", a: 1 },
              { q: "Distance from (1,1) to 3x+4y−5=0 = ___", a: "2/5" },
              { q: "Distance from (0,0) to x+y+6=0 = ___", a: "3√2" },
              { q: "Distance from (4,0) to 3x+4y−24=0 = ___", a: "12/5" },
              { q: "Distance from (2,1) to x−y+1=0 = ___", a: "√2" },
              { q: "Distance from (3,4) to x+y−1=0 = ___", a: "3√2" },
              { q: "Distance from (0,0) to 5x+12y+13=0 = ___", a: 1 },
              { q: "Distance from (0,5) to 3x+4y−20=0 = ___", a: 0 }
            ]
          },
          {
            id: "6.4.2",
            name: "Distance Between Parallel Lines",
            trick: "<strong>Trick: Distance between ax+by+c₁=0 and ax+by+c₂=0 is |c₁−c₂|/√(a²+b²).</strong><ul><li>Parallel lines share the same a and b coefficients.</li><li>Distance = |c₁−c₂|/√(a²+b²).</li><li>Example: 3x+4y+5=0 and 3x+4y+20=0 → |5−20|/5 = <strong>3</strong>.</li><li>Example: x+y+1=0 and x+y+7=0 → |1−7|/√2 = 6/√2 = <strong>3√2</strong>.</li></ul>",
            problems: [
              { q: "Distance between 3x+4y+5=0 and 3x+4y+20=0 = ___", a: 3 },
              { q: "Distance between x+y+1=0 and x+y+7=0 = ___", a: "3√2" },
              { q: "Distance between 5x+12y+3=0 and 5x+12y+16=0 = ___", a: 1 },
              { q: "Distance between 4x+3y+2=0 and 4x+3y+7=0 = ___", a: 1 },
              { q: "Distance between x−y+3=0 and x−y+5=0 = ___", a: "√2" },
              { q: "Distance between 3x+4y−5=0 and 3x+4y+10=0 = ___", a: 3 },
              { q: "Distance between 2x+2y+1=0 and 2x+2y+5=0 = ___", a: "√2" },
              { q: "Distance between 5x+12y−13=0 and 5x+12y+13=0 = ___", a: 2 },
              { q: "Distance between lines x+y=0 and x+y=4 = ___", a: "2√2" },
              { q: "Distance between 3x−4y+3=0 and 3x−4y+8=0 = ___", a: 1 },
              { q: "Distance between 12x+5y+1=0 and 12x+5y+14=0 = ___", a: 1 },
              { q: "Distance between x+y+3=0 and x+y−3=0 = ___", a: "3√2" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "7",
    name: "Algebra",
    subtopics: [
      {
        id: "7.1",
        name: "Linear Equations and Expressions",
        categories: [
          {
            id: "7.1.1",
            name: "Evaluating Expressions",
            trick: "<strong>Trick: Substitute the given value carefully, following order of operations (PEMDAS).</strong><ul><li>Order: Parentheses → Exponents → Multiplication/Division → Addition/Subtraction.</li><li>Always substitute with parentheses to avoid sign errors: replace x with (value).</li><li>Example: If x=3, evaluate 4x² - 2x + 5 → 4(9) - 6 + 5 = 36 - 6 + 5 = <strong>35</strong></li><li>Example: If a=2, b=3, evaluate a²+b² → 4+9 = <strong>13</strong></li><li>Example: If x=4, evaluate (x+2)(x-2) → 6×2 = <strong>12</strong> (or 16-4=12).</li></ul>",
            problems: [
              { q: "If x = 3, what is 4x² - 2x + 5?", a: 35 },
              { q: "If a = 2 and b = 3, what is a² + b²?", a: 13 },
              { q: "If x = 4, what is (x+2)(x-2)?", a: 12 },
              { q: "If x = 5, what is 3x - 7?", a: 8 },
              { q: "If x = 2 and y = 4, what is 3x + 2y?", a: 14 },
              { q: "If x = -2, what is x³?", a: -8 },
              { q: "If a = 3 and b = 4, what is 2a² - b?", a: 14 },
              { q: "If x = 10, what is x² - 5x + 6?", a: 56 },
              { q: "If t = 3, what is 2t² + t - 1?", a: 20 },
              { q: "If x = 0, what is x³ + x² + x + 1?", a: 1 },
              { q: "If x = 6, what is (x/2)² + 1?", a: 10 },
              { q: "If a = 5 and b = -2, what is a + b²?", a: 9 }
            ]
          },
          {
            id: "7.1.2",
            name: "Solving Linear Equations",
            trick: "<strong>Trick: Isolate the variable using inverse operations. One step at a time.</strong><ul><li>If adding: subtract both sides. If multiplying: divide both sides.</li><li>Example: 3x + 7 = 22 → 3x = 15 → x = <strong>5</strong></li><li>Example: 2(x-3) = 14 → x-3 = 7 → x = <strong>10</strong></li><li>Cross multiply for proportions: a/b = c/d → ad = bc.</li><li>Example: x/5 = 12/15 → 15x = 60 → x = <strong>4</strong></li></ul>",
            problems: [
              { q: "3x + 7 = 22. Solve for x.", a: 5 },
              { q: "2(x - 3) = 14. Solve for x.", a: 10 },
              { q: "5x - 3 = 2x + 9. Solve for x.", a: 4 },
              { q: "4x = 36. Solve for x.", a: 9 },
              { q: "x/5 = 12/15. Solve for x.", a: 4 },
              { q: "7x - 4 = 3x + 16. Solve for x.", a: 5 },
              { q: "2x + 3 = 15. Solve for x.", a: 6 },
              { q: "3(2x + 1) = 21. Solve for x.", a: 3 },
              { q: "(x + 4)/3 = 8. Solve for x.", a: 20 },
              { q: "6x - 10 = 4x + 14. Solve for x.", a: 12 },
              { q: "9 - 2x = 3. Solve for x.", a: 3 },
              { q: "5(x - 2) = 3(x + 4). Solve for x.", a: 11 }
            ]
          },
          {
            id: "7.1.3",
            name: "Function Inverses",
            trick: "<strong>Trick: To find f⁻¹(x), replace f(x) with y, swap x and y, then solve for y.</strong><ul><li>Step 1: Write y = f(x). Step 2: Swap x and y. Step 3: Solve for y. That's f⁻¹(x).</li><li>Example: f(x) = 2x+3 → y=2x+3 → x=2y+3 → y=(x−3)/2 → f⁻¹(x) = (x−3)/2.</li><li>Domain of f = Range of f⁻¹, and vice versa.</li><li>f(f⁻¹(x)) = x and f⁻¹(f(x)) = x (they undo each other).</li><li>Example: f(x) = x³ → f⁻¹(x) = ∛x = x^(1/3).</li><li>Graphically: f⁻¹ is the reflection of f across the line y = x.</li></ul>",
            problems: [
              { q: "If f(x) = 2x + 3, what is f⁻¹(x)?", a: "(x−3)/2" },
              { q: "If f(x) = x³, what is f⁻¹(x)?", a: "∛x" },
              { q: "If f(x) = x + 5, what is f⁻¹(7)?", a: 2 },
              { q: "If f(x) = 3x − 1, what is f⁻¹(x)?", a: "(x+1)/3" },
              { q: "If f(x) = x/4, what is f⁻¹(x)?", a: "4x" },
              { q: "If f(x) = 2x+1 and g(x) = f⁻¹(x), what is g(5)?", a: 2 },
              { q: "If f(x) = √x, what is f⁻¹(x)?", a: "x²" },
              { q: "If f(x) = 5x, what is f⁻¹(10)?", a: 2 },
              { q: "If f(x) = x² (x≥0), what is f⁻¹(x)?", a: "√x" },
              { q: "If f(x) = 2x−7, what is f⁻¹(3)?", a: 5 },
              { q: "The graph of f⁻¹ is a reflection of f across what line?", a: "y = x" },
              { q: "If f(3) = 7, what is f⁻¹(7)?", a: 3 }
            ]
          },
          {
            id: "7.1.4",
            name: "Systems of Equations",
            trick: "<strong>Trick: Use substitution or elimination. Look for easy cancellations.</strong><ul><li>Elimination: add or subtract equations to eliminate one variable.</li><li>Substitution: solve one equation for one variable, substitute into the other.</li><li>Example: x+y=10, x-y=4 → add: 2x=14 → x=7, y=3.</li><li>Example: 2x+3y=12, x+y=5 → from 2nd: x=5-y → sub: 2(5-y)+3y=12 → y=2, x=3.</li><li>Always check your answer by substituting back.</li></ul>",
            problems: [
              { q: "x + y = 10 and x - y = 4. What is x?", a: 7 },
              { q: "x + y = 10 and x - y = 4. What is y?", a: 3 },
              { q: "2x + y = 7 and x + y = 5. What is x?", a: 2 },
              { q: "3x + 2y = 16 and x + y = 6. What is y?", a: 2 },
              { q: "x + 2y = 11 and x - y = 2. What is y?", a: 3 },
              { q: "2x + 3y = 18 and x = y. What is x?", a: "18/5" },
              { q: "4x - y = 10 and 2x + y = 8. What is x?", a: 3 },
              { q: "5x + 2y = 24 and x + y = 7. What is x?", a: "10/3" },
              { q: "3x - 2y = 4 and x + y = 7. What is x?", a: "18/5" },
              { q: "x + y = 20 and 2x - y = 4. What is x?", a: 8 },
              { q: "x - y = 1 and x + y = 9. What is x?", a: 5 },
              { q: "3x + y = 13 and y = x + 1. What is x?", a: 3 }
            ]
          }
        ]
      },
      {
        id: "7.2",
        name: "Sequences and Series",
        categories: [
          {
            id: "7.2.1",
            name: "Arithmetic Sequences",
            trick: "<strong>Trick: Nth term = a + (n-1)d, where a is the first term and d is the common difference.</strong><ul><li>Find d (common difference) by subtracting consecutive terms.</li><li>Nth term formula: aₙ = a₁ + (n-1)d.</li><li>Example: 3, 7, 11, 15, ... → d=4 → 10th term = 3+(9)(4) = 3+36 = <strong>39</strong></li><li>Example: Find the 20th term of 5, 8, 11, ... → d=3 → 5+19(3) = 5+57 = <strong>62</strong></li><li>To find which term equals a value: solve a₁+(n-1)d = value for n.</li></ul>",
            problems: [
              { q: "In the sequence 3, 7, 11, 15, ..., what is the 10th term?", a: 39 },
              { q: "In the sequence 5, 8, 11, 14, ..., what is the 20th term?", a: 62 },
              { q: "In the sequence 2, 5, 8, ..., what is the 15th term?", a: 44 },
              { q: "What is the common difference of 4, 11, 18, 25, ...?", a: 7 },
              { q: "In the sequence 100, 93, 86, ..., what is the 8th term?", a: 51 },
              { q: "What is the 25th term of 1, 3, 5, 7, ...?", a: 49 },
              { q: "In the sequence 6, 10, 14, ..., which term equals 50?", a: 12 },
              { q: "What is the first term of an arithmetic sequence if the 5th term is 23 and d = 4?", a: 7 },
              { q: "In the sequence 3, 3.5, 4, 4.5, ..., what is the 12th term?", a: "8.5" },
              { q: "An arithmetic sequence has first term 10 and d = -3. What is the 7th term?", a: -8 },
              { q: "In the sequence 2, 9, 16, ..., what is the 10th term?", a: 65 },
              { q: "What term of 5, 9, 13, ... is equal to 101?", a: 25 }
            ]
          },
          {
            id: "7.2.2",
            name: "Geometric Sequences",
            trick: "<strong>Trick: Nth term = a × r^(n-1), where r is the common ratio.</strong><ul><li>Find r by dividing any term by the preceding term.</li><li>Example: 3, 6, 12, 24, ... → r=2 → 8th term = 3×2⁷ = 3×128 = <strong>384</strong></li><li>Example: 81, 27, 9, 3, ... → r=1/3 → 5th term = 81×(1/3)⁴ = 81/81 = <strong>1</strong></li><li>If you know the Nth and the (N+k)th terms: rᵏ = (Nth term)/(later term).</li></ul>",
            problems: [
              { q: "In the sequence 3, 6, 12, 24, ..., what is the 8th term?", a: 384 },
              { q: "In the sequence 81, 27, 9, 3, ..., what is the 5th term?", a: 1 },
              { q: "What is the common ratio of 5, 10, 20, 40, ...?", a: 2 },
              { q: "In the sequence 2, 6, 18, 54, ..., what is the 6th term?", a: 486 },
              { q: "In the sequence 1, -2, 4, -8, ..., what is the 7th term?", a: 64 },
              { q: "A geometric sequence has first term 4 and common ratio 3. What is the 5th term?", a: 324 },
              { q: "In the sequence 256, 128, 64, ..., what is the 7th term?", a: 4 },
              { q: "A geometric sequence has first term 5 and 4th term 40. What is the common ratio?", a: 2 },
              { q: "In the sequence 7, 7, 7, 7, ..., what is the 100th term?", a: 7 },
              { q: "A geometric sequence starts 2, 2√2, 4, ... What is the 7th term?", a: 16 },
              { q: "In the sequence 1000, 100, 10, ..., what is the 5th term?", a: "0.1" },
              { q: "A geometric sequence has first term 3 and ratio 4. What is the 4th term?", a: 192 }
            ]
          },
          {
            id: "7.2.3",
            name: "Sum Formulas",
            trick: "<strong>Trick: Arithmetic sum = n(a₁+aₙ)/2. Geometric sum = a(1-rⁿ)/(1-r) for r≠1.</strong><ul><li>Arithmetic: average the first and last term, multiply by count. S = n(first+last)/2.</li><li>Geometric finite: S = a(rⁿ-1)/(r-1) for r>1, or a(1-rⁿ)/(1-r).</li><li>Geometric infinite (|r|&lt;1): S = a/(1-r).</li><li>Example: Sum of 5+10+20+40+80 (5 terms, r=2): S = 5(2⁵-1)/(2-1) = 5×31 = <strong>155</strong></li><li>Infinite: 1+1/2+1/4+... = 1/(1-1/2) = <strong>2</strong></li></ul>",
            problems: [
              { q: "Find the sum of 5 + 10 + 20 + 40 + 80.", a: 155 },
              { q: "Find the infinite sum: 1 + 1/2 + 1/4 + 1/8 + ...", a: 2 },
              { q: "Find the sum of the first 6 terms of 3 + 6 + 12 + 24 + ...", a: 189 },
              { q: "Find the infinite sum: 3 + 1 + 1/3 + 1/9 + ...", a: "9/2" },
              { q: "Find the sum of 2 + 4 + 6 + ... + 50.", a: 650 },
              { q: "Find the sum of the first 5 terms of 1 + 3 + 9 + ...", a: 121 },
              { q: "Find the infinite sum: 8 + 4 + 2 + 1 + ...", a: 16 },
              { q: "What is the sum of the arithmetic series with first term 3, last term 57, and 10 terms?", a: 300 },
              { q: "Find the sum of 1 + 2 + 4 + 8 + 16 + 32.", a: 63 },
              { q: "Find the infinite sum: 10 + 5 + 2.5 + ...", a: 20 },
              { q: "What is the sum of the first 10 terms of 2 + 6 + 18 + ...?", a: 59048 },
              { q: "Find the sum of 4 + 8 + 12 + ... + 40.", a: 220 }
            ]
          }
        ]
      },
      {
        id: "7.3",
        name: "Quadratic Functions and Polynomials",
        categories: [
          {
            id: "7.3.1",
            name: "Discriminant and Number of Roots",
            trick: "<strong>Trick: For ax²+bx+c=0, discriminant D = b²−4ac. D>0: two real roots; D=0: one root; D<0: no real roots.</strong><ul><li>Discriminant tells you the nature of solutions without solving.</li><li>D > 0: two distinct real roots.</li><li>D = 0: exactly one real root (double root, parabola tangent to x-axis).</li><li>D < 0: no real roots (two complex roots).</li><li>Example: x²−5x+6=0 → D=25−24=1>0 → <strong>two real roots</strong></li><li>Example: x²−6x+9=0 → D=36−36=0 → <strong>one real root</strong> (x=3)</li><li>Example: x²+x+1=0 → D=1−4<0 → <strong>no real roots</strong></li></ul>",
            problems: [
              { q: "For x²−5x+6=0, what is the discriminant?", a: 1 },
              { q: "For x²−6x+9=0, how many real roots?", a: 1 },
              { q: "For x²+x+1=0, how many real roots?", a: 0 },
              { q: "For 2x²−3x+1=0, what is the discriminant?", a: 1 },
              { q: "For x²+4x+4=0, how many real roots?", a: 1 },
              { q: "For x²−4=0, what is the discriminant?", a: 16 },
              { q: "For x²+2x+5=0, how many real roots?", a: 0 },
              { q: "For 3x²−6x+3=0, what is the discriminant?", a: 0 },
              { q: "What value of k makes x²+kx+9=0 have exactly one root?", a: 6 },
              { q: "For x²−7x+10=0, what is the discriminant?", a: 9 },
              { q: "For 2x²+5x+3=0, what is the discriminant?", a: 1 },
              { q: "For x²+3x+4=0, how many real roots?", a: 0 }
            ]
          },
          {
            id: "7.3.2",
            name: "Sum and Product of Roots (Vieta's Formulas)",
            trick: "<strong>Trick: For ax²+bx+c=0 with roots r₁,r₂: sum = −b/a and product = c/a.</strong><ul><li>You don't need to find the actual roots — just use the coefficients.</li><li>Sum of roots: r₁+r₂ = −b/a.</li><li>Product of roots: r₁×r₂ = c/a.</li><li>Example: x²−5x+6=0 → sum = 5, product = 6 → roots are 2 and 3.</li><li>Example: 2x²+3x−5=0 → sum = −3/2, product = −5/2.</li><li>Reverse: if roots are 3 and −4, equation is x²+(4−3)x+(3×(−4))=0 → x²+x−12=0.</li></ul>",
            problems: [
              { q: "For x²−5x+6=0, what is the sum of the roots?", a: 5 },
              { q: "For x²−5x+6=0, what is the product of the roots?", a: 6 },
              { q: "For x²+7x+12=0, what is the sum of the roots?", a: -7 },
              { q: "For 2x²−8x+6=0, what is the sum of the roots?", a: 4 },
              { q: "For x²−3x−10=0, what is the product of the roots?", a: -10 },
              { q: "Write a quadratic with roots 3 and −4.", a: "x²+x−12=0" },
              { q: "For 3x²+6x−9=0, what is the product of the roots?", a: -3 },
              { q: "The roots of a quadratic sum to 7 and multiply to 12. What is the quadratic?", a: "x²−7x+12=0" },
              { q: "For x²−10x+24=0, what are the roots?", a: "4 and 6" },
              { q: "For 2x²−7x+3=0, what is the sum of the roots?", a: "7/2" },
              { q: "For x²+x−6=0, what is the product of the roots?", a: -6 },
              { q: "Two roots multiply to 10 and sum to 7. Find the roots.", a: "2 and 5" }
            ]
          },
          {
            id: "7.3.3",
            name: "Vertex of a Parabola",
            trick: "<strong>Trick: For y = ax²+bx+c, vertex is at x = −b/(2a) and y = c − b²/(4a).</strong><ul><li>The vertex x-coordinate: x = −b/(2a).</li><li>Plug back into equation for y, or use y = c − b²/(4a).</li><li>Example: y = x²−4x+7 → x = 4/2 = 2 → y = 4−8+7 = 3 → vertex <strong>(2, 3)</strong>.</li><li>Vertex form: y = a(x−h)² + k, vertex = (h, k).</li><li>Example: y = 2(x−3)²+5 → vertex = <strong>(3, 5)</strong>.</li><li>Axis of symmetry: x = −b/(2a) (same as vertex x-coordinate).</li></ul>",
            problems: [
              { q: "y = x²−4x+7. What is the x-coordinate of the vertex?", a: 2 },
              { q: "y = x²−4x+7. What is the vertex?", a: "(2, 3)" },
              { q: "y = x²+6x+8. What is the x-coordinate of the vertex?", a: -3 },
              { q: "y = 2(x−3)²+5. What is the vertex?", a: "(3, 5)" },
              { q: "y = x²−8x+10. What is the minimum value of y?", a: -6 },
              { q: "y = −x²+4x−1. What is the maximum value?", a: 3 },
              { q: "y = x²+2x+5. What is the vertex?", a: "(-1, 4)" },
              { q: "y = 3x²−12x+7. What is the axis of symmetry?", a: "x = 2" },
              { q: "y = x²+10x+25. What is the vertex?", a: "(-5, 0)" },
              { q: "y = −2(x+1)²+8. What is the vertex?", a: "(-1, 8)" },
              { q: "y = x²−6x+9. What is the vertex?", a: "(3, 0)" },
              { q: "y = 4x²−8x+5. What is the minimum value?", a: 1 }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "8",
    name: "Powers, Roots, and Logarithms",
    subtopics: [
      {
        id: "8.1",
        name: "Exponents",
        categories: [
          {
            id: "8.1.1",
            name: "Powers of 2",
            trick: "<strong>Trick: Memorize powers of 2 up to 2¹⁵ = 32768.</strong><ul><li>2⁰=1, 2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32, 2⁶=64, 2⁷=128, 2⁸=256, 2⁹=512, 2¹⁰=1024</li><li>2¹¹=2048, 2¹²=4096, 2¹³=8192, 2¹⁴=16384, 2¹⁵=32768</li><li>Each term is double the previous. To get 2ⁿ quickly, start from a known power and double.</li><li>Example: 2¹² = 2¹⁰ × 2² = 1024 × 4 = <strong>4096</strong></li><li>Note: 2¹⁰ ≈ 10³ = 1000 (useful for computer science and binary problems).</li></ul>",
            problems: [
              { q: "2⁸ = ___", a: 256 },
              { q: "2¹⁰ = ___", a: 1024 },
              { q: "2¹² = ___", a: 4096 },
              { q: "2⁷ = ___", a: 128 },
              { q: "2⁵ = ___", a: 32 },
              { q: "2¹⁴ = ___", a: 16384 },
              { q: "2⁹ = ___", a: 512 },
              { q: "2¹¹ = ___", a: 2048 },
              { q: "2¹³ = ___", a: 8192 },
              { q: "2⁶ = ___", a: 64 },
              { q: "What is 2⁸ × 2³?", a: 2048 },
              { q: "What is 2¹⁰ ÷ 2⁴?", a: 64 }
            ]
          },
          {
            id: "8.1.2",
            name: "Powers of 3 and Other Bases",
            trick: "<strong>Trick: Memorize small powers of 3, 4, 5 and use properties to extend.</strong><ul><li>Powers of 3: 3¹=3, 3²=9, 3³=27, 3⁴=81, 3⁵=243, 3⁶=729, 3⁷=2187, 3⁸=6561</li><li>Powers of 5: 5¹=5, 5²=25, 5³=125, 5⁴=625, 5⁵=3125</li><li>Powers of 4: note 4ⁿ = (2²)ⁿ = 2²ⁿ. So 4³ = 2⁶ = 64.</li><li>Products of bases: 6ⁿ = 2ⁿ × 3ⁿ. Example: 6⁴ = 16 × 81 = <strong>1296</strong>.</li><li>Example: 3⁵ = 243; 3⁶ = 729.</li></ul>",
            problems: [
              { q: "3⁵ = ___", a: 243 },
              { q: "3⁶ = ___", a: 729 },
              { q: "4⁴ = ___", a: 256 },
              { q: "5⁴ = ___", a: 625 },
              { q: "6³ = ___", a: 216 },
              { q: "7³ = ___", a: 343 },
              { q: "3⁴ = ___", a: 81 },
              { q: "9³ = ___", a: 729 },
              { q: "5³ = ___", a: 125 },
              { q: "What is 3⁷?", a: 2187 },
              { q: "What is 4⁵?", a: 1024 },
              { q: "What is 6⁴?", a: 1296 }
            ]
          },
          {
            id: "8.1.3",
            name: "Negative and Fractional Exponents",
            trick: "<strong>Trick: Negative exponent = reciprocal. Fractional exponent = root.</strong><ul><li>a⁻ⁿ = 1/aⁿ. Example: 2⁻³ = 1/8.</li><li>a^(1/n) = the nth root of a. Example: 27^(1/3) = ∛27 = 3.</li><li>a^(m/n) = (nth root of a)^m = nth root of aᵐ. Example: 8^(2/3) = (∛8)² = 2² = <strong>4</strong>.</li><li>Example: 16^(3/4) = (⁴√16)³ = 2³ = <strong>8</strong>.</li><li>Negative fractional: 9^(-1/2) = 1/√9 = <strong>1/3</strong>.</li></ul>",
            problems: [
              { q: "2⁻³ = ___", a: "1/8" },
              { q: "27^(1/3) = ___", a: 3 },
              { q: "8^(2/3) = ___", a: 4 },
              { q: "16^(3/4) = ___", a: 8 },
              { q: "9^(-1/2) = ___", a: "1/3" },
              { q: "4^(5/2) = ___", a: 32 },
              { q: "32^(3/5) = ___", a: 8 },
              { q: "125^(2/3) = ___", a: 25 },
              { q: "10⁻² = ___", a: 0.01 },
              { q: "64^(1/6) = ___", a: 2 },
              { q: "81^(3/4) = ___", a: 27 },
              { q: "100^(-1/2) = ___", a: 0.1 }
            ]
          }
        ]
      },
      {
        id: "8.2",
        name: "Roots",
        categories: [
          {
            id: "8.2.1",
            name: "Perfect Square Roots",
            trick: "<strong>Trick: Memorize squares 1²–25² and use estimation + refinement for others.</strong><ul><li>Know: √1=1, √4=2, √9=3, √16=4, √25=5, √36=6, √49=7, √64=8, √81=9, √100=10</li><li>√121=11, √144=12, √169=13, √196=14, √225=15, √256=16, √289=17, √324=18, √361=19, √400=20</li><li>For non-perfect squares: bracket between two known squares, estimate.</li><li>Example: √529 → 23²=529 → <strong>23</strong>. To verify: 23×23=529.</li></ul>",
            problems: [
              { q: "√169 = ___", a: 13 },
              { q: "√289 = ___", a: 17 },
              { q: "√441 = ___", a: 21 },
              { q: "√529 = ___", a: 23 },
              { q: "√625 = ___", a: 25 },
              { q: "√784 = ___", a: 28 },
              { q: "√961 = ___", a: 31 },
              { q: "√1024 = ___", a: 32 },
              { q: "√1225 = ___", a: 35 },
              { q: "√1444 = ___", a: 38 },
              { q: "√1764 = ___", a: 42 },
              { q: "√2025 = ___", a: 45 }
            ]
          },
          {
            id: "8.2.2",
            name: "Cube Roots of Perfect Cubes",
            trick: "<strong>Trick: The units digit of a perfect cube uniquely determines the units digit of its cube root.</strong><ul><li>0³→0, 1³→1, 2³→8, 3³→7, 4³→4, 5³→5, 6³→6, 7³→3, 8³→2, 9³→9.</li><li>For 2- or 3-digit cube roots: estimate by knowing 10³=1000, 20³=8000, etc.</li><li>Example: ∛17576 → ends in 6 → cube root ends in 6; 26³=17576 → <strong>26</strong>.</li><li>Memorize: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000, 1331, 1728, 2197, 2744, 3375, 4096, 4913, 5832, 6859, 8000, 9261, 10648.</li></ul>",
            problems: [
              { q: "∛8 = ___", a: 2 },
              { q: "∛27 = ___", a: 3 },
              { q: "∛125 = ___", a: 5 },
              { q: "∛512 = ___", a: 8 },
              { q: "∛1000 = ___", a: 10 },
              { q: "∛1728 = ___", a: 12 },
              { q: "∛3375 = ___", a: 15 },
              { q: "∛4096 = ___", a: 16 },
              { q: "∛6859 = ___", a: 19 },
              { q: "∛8000 = ___", a: 20 },
              { q: "∛2197 = ___", a: 13 },
              { q: "∛10648 = ___", a: 22 }
            ]
          },
          {
            id: "8.2.3",
            name: "Approximating Square Roots",
            trick: "<strong>Trick: √N ≈ √a + (N−a)/(2√a), where a is the nearest perfect square below N.</strong><ul><li>Find the nearest perfect square a below N. Then √N ≈ √a + (N−a)/(2√a).</li><li>Example: √50 → nearest square below is 49, √49=7 → √50 ≈ 7 + 1/14 ≈ <strong>7.07</strong>.</li><li>Example: √20 → nearest square below is 16, √16=4 → √20 ≈ 4 + 4/8 = 4.5 (actual ≈ 4.47).</li><li>Better: average method: guess g, improve: better = (g + N/g)/2.</li><li>Example: √200 → √196=14 → √200 ≈ 14 + 4/28 ≈ <strong>14.14</strong>.</li><li>Key values: √2≈1.414, √3≈1.732, √5≈2.236, √6≈2.449, √7≈2.646, √10≈3.162.</li></ul>",
            problems: [
              { q: "Approximate √2 to 3 decimal places.", a: "1.414" },
              { q: "Approximate √3 to 3 decimal places.", a: "1.732" },
              { q: "Approximate √5 to 3 decimal places.", a: "2.236" },
              { q: "Approximate √10 to 3 decimal places.", a: "3.162" },
              { q: "Between which two integers does √50 lie?", a: "7 and 8" },
              { q: "Between which two integers does √200 lie?", a: "14 and 15" },
              { q: "Approximate √7 to 3 decimal places.", a: "2.646" },
              { q: "Between which two integers does √30 lie?", a: "5 and 6" },
              { q: "√6 ≈ ___  (3 decimal places)", a: "2.449" },
              { q: "Between which two integers does √150 lie?", a: "12 and 13" },
              { q: "Approximate √8 to 3 decimal places.", a: "2.828" },
              { q: "What is √(2/3) approximately? (3 decimals)", a: "0.816" }
            ]
          },
          {
            id: "8.2.4",
            name: "Simplifying Radicals",
            trick: "<strong>Trick: Factor out perfect squares (or cubes) from under the radical.</strong><ul><li>√(a×b) = √a × √b. Pull out any perfect square factors.</li><li>Example: √72 = √(36×2) = 6√2.</li><li>Example: √180 = √(36×5) = 6√5.</li><li>Example: √108 = √(36×3) = 6√3.</li><li>For cube roots: √[3]{24} = √[3]{8×3} = 2∛3.</li><li>To add radicals: they must have the same radicand. 3√2 + 5√2 = 8√2.</li></ul>",
            problems: [
              { q: "Simplify √72.", a: "6√2" },
              { q: "Simplify √180.", a: "6√5" },
              { q: "Simplify √50.", a: "5√2" },
              { q: "Simplify √48.", a: "4√3" },
              { q: "Simplify √200.", a: "10√2" },
              { q: "Simplify √75.", a: "5√3" },
              { q: "Simplify √98.", a: "7√2" },
              { q: "Simplify √300.", a: "10√3" },
              { q: "Simplify √108.", a: "6√3" },
              { q: "Simplify √32.", a: "4√2" },
              { q: "Simplify √45.", a: "3√5" },
              { q: "Simplify √125.", a: "5√5" }
            ]
          }
        ]
      },
      {
        id: "8.3",
        name: "Logarithms",
        categories: [
          {
            id: "8.3.1",
            name: "Log Rules",
            trick: "<strong>Trick: Use the four key log rules: product, quotient, power, and change of base.</strong><ul><li>log(xy) = log(x) + log(y)</li><li>log(x/y) = log(x) − log(y)</li><li>log(xⁿ) = n·log(x)</li><li>log_b(x) = log(x)/log(b) (change of base)</li><li>log_b(b) = 1; log_b(1) = 0; log_b(b^n) = n</li><li>Example: log₂(32) = log₂(2⁵) = <strong>5</strong></li><li>Example: log₃(81) = log₃(3⁴) = <strong>4</strong></li></ul>",
            problems: [
              { q: "log₂(32) = ___", a: 5 },
              { q: "log₃(81) = ___", a: 4 },
              { q: "log₅(125) = ___", a: 3 },
              { q: "log₁₀(1000) = ___", a: 3 },
              { q: "log₂(64) = ___", a: 6 },
              { q: "log₄(64) = ___", a: 3 },
              { q: "log₂(1/8) = ___", a: -3 },
              { q: "log₁₀(0.01) = ___", a: -2 },
              { q: "log₃(1) = ___", a: 0 },
              { q: "If log₂(x) = 5, what is x?", a: 32 },
              { q: "log₆(36) = ___", a: 2 },
              { q: "log₁₀(10⁷) = ___", a: 7 }
            ]
          },
          {
            id: "8.3.2",
            name: "Logarithm Expressions and Properties",
            trick: "<strong>Trick: Simplify using log rules before evaluating. Combine logs with same base.</strong><ul><li>log(a) + log(b) = log(ab); log(a) − log(b) = log(a/b).</li><li>Example: log₂(4) + log₂(8) = log₂(32) = <strong>5</strong></li><li>Example: log₃(54) − log₃(2) = log₃(27) = <strong>3</strong></li><li>Example: 2·log₅(5) + log₅(25) = 2·1 + 2 = <strong>4</strong></li><li>Natural log: ln(e) = 1; ln(e²) = 2; ln(1) = 0.</li><li>log₁₀(2) ≈ 0.301; log₁₀(3) ≈ 0.477; log₁₀(5) ≈ 0.699.</li></ul>",
            problems: [
              { q: "log₂(4) + log₂(8) = ___", a: 5 },
              { q: "log₃(54) − log₃(2) = ___", a: 3 },
              { q: "2·log₁₀(10) + log₁₀(100) = ___", a: 4 },
              { q: "log₂(16) − log₂(2) = ___", a: 3 },
              { q: "ln(e³) = ___", a: 3 },
              { q: "log₅(5⁴) = ___", a: 4 },
              { q: "log₂(32) − log₂(4) = ___", a: 3 },
              { q: "3·log₂(2) = ___", a: 3 },
              { q: "log₁₀(100) + log₁₀(10) = ___", a: 3 },
              { q: "ln(e) + ln(e²) = ___", a: 3 },
              { q: "log₃(9) + log₃(27) = ___", a: 5 },
              { q: "log₂(8) × log₈(2) = ___", a: 1 }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "9",
    name: "Probability and Combinatorics",
    subtopics: [
      {
        id: "9.1",
        name: "Counting",
        categories: [
          {
            id: "9.1.1",
            name: "Factorials",
            trick: "<strong>Trick: n! = n × (n-1) × (n-2) × ... × 2 × 1. Know values up to 10!.</strong><ul><li>0!=1, 1!=1, 2!=2, 3!=6, 4!=24, 5!=120, 6!=720, 7!=5040, 8!=40320, 9!=362880, 10!=3628800.</li><li>Cancel before computing: 8!/6! = 8×7 = <strong>56</strong>.</li><li>Example: 10!/8! = 10×9 = <strong>90</strong>.</li><li>n!/n = (n-1)!; n! = n × (n-1)!</li><li>Example: What is 7!/5!? → 7×6 = <strong>42</strong>.</li></ul>",
            problems: [
              { q: "5! = ___", a: 120 },
              { q: "7! = ___", a: 5040 },
              { q: "8!/6! = ___", a: 56 },
              { q: "10!/8! = ___", a: 90 },
              { q: "6! = ___", a: 720 },
              { q: "9!/7! = ___", a: 72 },
              { q: "What is 4! + 3!?", a: 30 },
              { q: "What is 5! ÷ 4!?", a: 5 },
              { q: "What is 6! / (3! × 3!)?", a: 20 },
              { q: "What is 10! / 7!?", a: 720 },
              { q: "What is 8! / (4! × 4!)?", a: 70 },
              { q: "What is 4! × 3! / 2!?", a: 72 }
            ]
          },
          {
            id: "9.1.2",
            name: "Permutations",
            trick: "<strong>Trick: P(n,r) = n!/(n-r)! = n × (n-1) × ... × (n-r+1).</strong><ul><li>A permutation is an ordered arrangement. Order matters.</li><li>P(n,r): the number of ways to choose and arrange r items from n distinct items.</li><li>Example: P(5,3) = 5×4×3 = <strong>60</strong></li><li>Example: How many 3-digit PINs from digits 1-7 with no repeats? P(7,3) = 7×6×5 = <strong>210</strong>.</li><li>P(n,n) = n! (all items arranged).</li></ul>",
            problems: [
              { q: "P(5, 3) = ___", a: 60 },
              { q: "P(7, 2) = ___", a: 42 },
              { q: "P(6, 4) = ___", a: 360 },
              { q: "P(8, 3) = ___", a: 336 },
              { q: "How many ways can 4 people be arranged in a row?", a: 24 },
              { q: "P(10, 2) = ___", a: 90 },
              { q: "How many 3-digit numbers can be formed from 1,2,3,4,5 with no repeats?", a: 60 },
              { q: "P(9, 3) = ___", a: 504 },
              { q: "How many ways can first, second, and third place be awarded among 8 runners?", a: 336 },
              { q: "P(6, 6) = ___", a: 720 },
              { q: "P(4, 2) = ___", a: 12 },
              { q: "How many ways can 5 books be arranged on a shelf?", a: 120 }
            ]
          },
          {
            id: "9.1.3",
            name: "Combinations",
            trick: "<strong>Trick: C(n,r) = n! / (r!(n-r)!) = P(n,r) / r!. Order does NOT matter.</strong><ul><li>Use C when the selection is unordered (e.g., choosing a committee, a hand of cards).</li><li>C(n,r) = C(n, n-r). Use whichever is easier to compute.</li><li>Example: C(6,2) = 6×5/2 = 15. C(10,3) = 10×9×8/(3×2×1) = 120.</li><li>Pascal\'s Triangle: C(n,r) is the (r+1)th element of row n.</li><li>Tip: C(n,2) = n(n-1)/2 is especially common — same as the triangular number formula.</li></ul>",
            problems: [
              { q: "C(6, 2) = ___", a: 15 },
              { q: "C(10, 3) = ___", a: 120 },
              { q: "C(8, 4) = ___", a: 70 },
              { q: "C(5, 2) = ___", a: 10 },
              { q: "How many ways can a committee of 3 be chosen from 7 people?", a: 35 },
              { q: "C(9, 2) = ___", a: 36 },
              { q: "How many ways can 4 cards be chosen from a deck of 10?", a: 210 },
              { q: "C(7, 3) = ___", a: 35 },
              { q: "C(12, 2) = ___", a: 66 },
              { q: "How many ways can 5 students be selected from a class of 12?", a: 792 },
              { q: "C(6, 4) = ___", a: 15 },
              { q: "C(10, 5) = ___", a: 252 }
            ]
          }
        ]
      },
      {
        id: "9.2",
        name: "Probability",
        categories: [
          {
            id: "9.2.1",
            name: "Basic Probability",
            trick: "<strong>Trick: P(event) = (favorable outcomes) / (total outcomes). Always between 0 and 1.</strong><ul><li>List or count favorable and total outcomes carefully.</li><li>P(not A) = 1 - P(A) (complement rule).</li><li>Example: Rolling a die, P(even) = 3/6 = <strong>1/2</strong>.</li><li>Example: Drawing a heart from a standard deck: P = 13/52 = <strong>1/4</strong>.</li><li>Express as fraction, decimal, or percent as directed.</li></ul>",
            problems: [
              { q: "A fair die is rolled. What is the probability of rolling a 4?", a: "1/6" },
              { q: "A fair die is rolled. What is the probability of rolling an even number?", a: "1/2" },
              { q: "A card is drawn from a standard 52-card deck. What is P(heart)?", a: "1/4" },
              { q: "A bag has 3 red and 7 blue marbles. What is P(red)?", a: "3/10" },
              { q: "A fair coin is flipped. What is P(heads)?", a: "1/2" },
              { q: "A die is rolled. What is P(number > 4)?", a: "1/3" },
              { q: "A die is rolled. What is P(not 6)?", a: "5/6" },
              { q: "A bag has 5 red, 3 blue, 2 green. What is P(green)?", a: "1/5" },
              { q: "A deck of cards: what is P(face card)?", a: "3/13" },
              { q: "A die is rolled. What is P(prime)?", a: "1/2" },
              { q: "A bag has 4 red and 6 blue. P(not red) = ___", a: "3/5" },
              { q: "One card from a 52-card deck: P(ace) = ___", a: "1/13" }
            ]
          },
          {
            id: "9.2.2",
            name: "Compound Events",
            trick: "<strong>Trick: AND (independent) = multiply. OR (mutually exclusive) = add.</strong><ul><li>P(A and B) = P(A) × P(B) if A and B are independent.</li><li>P(A or B) = P(A) + P(B) - P(A and B).</li><li>P(A or B) = P(A) + P(B) if mutually exclusive (can\'t happen at same time).</li><li>Example: Two coins: P(both heads) = 1/2 × 1/2 = <strong>1/4</strong>.</li><li>Example: Two dice: P(sum = 7) → count favorable pairs: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 out of 36 = <strong>1/6</strong>.</li></ul>",
            problems: [
              { q: "Two fair coins are flipped. What is P(both heads)?", a: "1/4" },
              { q: "Two dice are rolled. What is P(sum = 7)?", a: "1/6" },
              { q: "Two dice are rolled. What is P(sum = 12)?", a: "1/36" },
              { q: "A coin is flipped and a die is rolled. What is P(heads and 6)?", a: "1/12" },
              { q: "Two dice: What is P(sum = 2)?", a: "1/36" },
              { q: "Two dice: What is P(sum = 11)?", a: "1/18" },
              { q: "One card drawn: P(red or ace) = ___", a: "7/13" },
              { q: "Two dice: What is P(both show the same number)?", a: "1/6" },
              { q: "P(A) = 1/3, P(B) = 1/4, A and B independent. P(A and B) = ___", a: "1/12" },
              { q: "A bag has 3 red and 7 blue. Two draws with replacement. P(both red) = ___", a: "9/100" },
              { q: "Two coins: P(at least one head) = ___", a: "3/4" },
              { q: "P(A) = 0.4, P(not A) = ___", a: 0.6 }
            ]
          }
        ]
      },
      {
        id: "9.3",
        name: "Sets",
        categories: [
          {
            id: "9.3.1",
            name: "Set Operations (Union, Intersection, Complement)",
            trick: "<strong>Trick: |A∪B| = |A| + |B| − |A∩B|. Draw a Venn diagram to organize information.</strong><ul><li>Union (A∪B): all elements in A or B (or both).</li><li>Intersection (A∩B): only elements in both A and B.</li><li>Complement (Aᶜ or A'): elements NOT in A.</li><li>|A∪B| = |A| + |B| − |A∩B| (Inclusion-Exclusion).</li><li>Example: |A|=10, |B|=8, |A∩B|=3 → |A∪B| = 10+8−3 = <strong>15</strong>.</li><li>Example: 30 students: 18 take math, 15 take science, 8 take both → math or science = 18+15−8 = <strong>25</strong>.</li></ul>",
            problems: [
              { q: "|A|=10, |B|=8, |A∩B|=3. What is |A∪B|?", a: 15 },
              { q: "30 students: 18 take math, 15 take science, 8 take both. How many take at least one?", a: 25 },
              { q: "|A|=7, |B|=5, |A∪B|=10. What is |A∩B|?", a: 2 },
              { q: "A={1,2,3,4}, B={3,4,5,6}. What is |A∩B|?", a: 2 },
              { q: "A={1,2,3,4}, B={3,4,5,6}. What is |A∪B|?", a: 6 },
              { q: "50 people: 30 like cats, 25 like dogs, 10 like both. How many like neither?", a: 5 },
              { q: "If |A|=15, |B|=12, |A∩B|=5, what is |A∪B|?", a: 22 },
              { q: "A universal set has 20 elements. |A|=12. What is |Aᶜ|?", a: 8 },
              { q: "100 students: 60 study French, 45 study Spanish, 20 study both. How many study neither?", a: 15 },
              { q: "If A⊂B and |A|=5, |B|=9, what is |A∩B|?", a: 5 },
              { q: "If A and B are disjoint sets with |A|=7, |B|=4, what is |A∪B|?", a: 11 },
              { q: "In a Venn diagram: only A=5, only B=7, both=3. How many total?", a: 15 }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "10",
    name: "Miscellaneous / Advanced",
    subtopics: [
      {
        id: "10.1",
        name: "Base Conversions",
        categories: [
          {
            id: "10.1.1",
            name: "Binary (Base 2)",
            trick: "<strong>Trick: Each binary digit (bit) represents a power of 2. Convert by summing powers.</strong><ul><li>Binary to decimal: read bits right to left as 2⁰, 2¹, 2², ... Sum the powers where bit = 1.</li><li>Example: 1011₂ = 1(8)+0(4)+1(2)+1(1) = <strong>11</strong>.</li><li>Decimal to binary: repeatedly divide by 2 and read remainders from bottom up.</li><li>Example: 13 → 13÷2=6R1, 6÷2=3R0, 3÷2=1R1, 1÷2=0R1 → read up: <strong>1101₂</strong>.</li><li>Powers: 1,2,4,8,16,32,64,128,256,512,1024.</li></ul>",
            problems: [
              { q: "Convert 1011₂ to decimal.", a: 11 },
              { q: "Convert 1101₂ to decimal.", a: 13 },
              { q: "Convert 10110₂ to decimal.", a: 22 },
              { q: "Convert 11111₂ to decimal.", a: 31 },
              { q: "Convert 13 to binary.", a: "1101" },
              { q: "Convert 25 to binary.", a: "11001" },
              { q: "Convert 100000₂ to decimal.", a: 32 },
              { q: "Convert 1010101₂ to decimal.", a: 85 },
              { q: "Convert 47 to binary.", a: "101111" },
              { q: "What is 1100₂ + 0011₂ in decimal?", a: 15 },
              { q: "Convert 111111₂ to decimal.", a: 63 },
              { q: "Convert 64 to binary.", a: "1000000" }
            ]
          },
          {
            id: "10.1.2",
            name: "Other Bases",
            trick: "<strong>Trick: For base b, each digit is multiplied by the appropriate power of b.</strong><ul><li>Base 8 (octal): digits 0-7. Powers of 8: 1, 8, 64, 512.</li><li>Example: 147₈ = 1(64)+4(8)+7(1) = 64+32+7 = <strong>103</strong>.</li><li>Base 16 (hex): digits 0-9 then A=10, B=11, C=12, D=13, E=14, F=15.</li><li>Example: 1F₁₆ = 1(16)+15(1) = <strong>31</strong>.</li><li>Base 3: digits 0,1,2. Example: 210₃ = 2(9)+1(3)+0(1) = 18+3 = <strong>21</strong>.</li><li>General: move left = multiply by base. Move right = divide by base.</li></ul>",
            problems: [
              { q: "Convert 147₈ to base 10.", a: 103 },
              { q: "Convert 1F₁₆ to base 10.", a: 31 },
              { q: "Convert 210₃ to base 10.", a: 21 },
              { q: "Convert 34₅ to base 10.", a: 19 },
              { q: "Convert 255 to base 16 (hexadecimal).", a: "FF" },
              { q: "Convert 100₈ to base 10.", a: 64 },
              { q: "Convert 101₃ to base 10.", a: 10 },
              { q: "Convert 32 to base 5.", a: "112" },
              { q: "What is 2A₁₆ in base 10?", a: 42 },
              { q: "Convert 1000₂ to base 10.", a: 8 },
              { q: "Convert 111₅ to base 10.", a: 31 },
              { q: "What is FF₁₆ in base 10?", a: 255 }
            ]
          },
          {
            id: "10.1.3",
            name: "Arithmetic in Other Bases",
            trick: "<strong>Trick: Add/subtract in base b just like base 10, but carry/borrow when the column reaches b.</strong><ul><li>Example (base 2): 1011₂+0110₂ → add bit by bit, carry when sum=2.</li><li>Example (base 8): 37₈+25₈ → 7+5=12=1×8+4 → write 4 carry 1; 3+2+1=6 → <strong>64₈</strong>.</li><li>Base 16: A=10, B=11, ..., F=15. A+7=17=11₁₆ (write 1, carry 1).</li><li>For multiplication: same digit-by-digit process with base-b carries.</li></ul>",
            problems: [
              { q: "1011₂ + 0110₂ = ___₂", a: "10001" },
              { q: "37₈ + 25₈ = ___₈", a: "64" },
              { q: "1100₂ − 0101₂ = ___₂", a: "111" },
              { q: "1A₁₆ + 0B₁₆ = ___₁₆", a: "25" },
              { q: "77₈ + 11₈ = ___₈", a: "110" },
              { q: "1111₂ + 1111₂ = ___₂", a: "11110" },
              { q: "FF₁₆ + 01₁₆ = ___₁₆", a: "100" },
              { q: "101₂ × 11₂ = ___₂", a: "1111" },
              { q: "22₃ + 11₃ = ___₃", a: "110" },
              { q: "34₅ + 43₅ = ___₅", a: "132" },
              { q: "10000₂ − 1₂ = ___₂", a: "1111" },
              { q: "In base 7, what is 6 + 4?", a: "13" }
            ]
          },
          {
            id: "10.1.4",
            name: "Converting Between Non-Decimal Bases",
            trick: "<strong>Trick: Binary ↔ Octal: group bits in threes. Binary ↔ Hex: group bits in fours.</strong><ul><li>Binary to Octal: group binary digits in threes from the right. Each group = one octal digit.</li><li>Binary to Hex: group binary digits in fours from the right.</li><li>Example: 101110₂ → 101|110 → 5 and 6 → <strong>56₈</strong>.</li><li>Example: 10111100₂ → 1011|1100 → B and C → <strong>BC₁₆</strong>.</li><li>Octal ↔ Hex: convert each to binary first, then regroup.</li></ul>",
            problems: [
              { q: "Convert 101110₂ to octal.", a: "56" },
              { q: "Convert 10111100₂ to hexadecimal.", a: "BC" },
              { q: "Convert 57₈ to hexadecimal.", a: "2F" },
              { q: "Convert 3F₁₆ to octal.", a: "77" },
              { q: "Convert 11010₂ to octal.", a: "32" },
              { q: "Convert A4₁₆ to octal.", a: "244" },
              { q: "Convert 111111₂ to octal.", a: "77" },
              { q: "Convert 111111₂ to hexadecimal.", a: "3F" },
              { q: "Convert 100₈ to binary.", a: "1000000" },
              { q: "Convert 10₁₆ to octal.", a: "20" },
              { q: "Convert 1001001₂ to hexadecimal.", a: "49" },
              { q: "Convert FF₁₆ to binary.", a: "11111111" }
            ]
          }
        ]
      },
      {
        id: "10.2",
        name: "Modular Arithmetic",
        categories: [
          {
            id: "10.2.1",
            name: "Basic Modular Arithmetic",
            trick: "<strong>Trick: a mod m = remainder when a is divided by m. Reduce early and often.</strong><ul><li>Work with residues: replace each number with its remainder before multiplying or adding.</li><li>(a + b) mod m = ((a mod m) + (b mod m)) mod m.</li><li>(a × b) mod m = ((a mod m) × (b mod m)) mod m.</li><li>Example: 47 mod 5 = 2 (since 47 = 9×5 + 2).</li><li>Example: (23 × 17) mod 7 → 23 mod 7 = 2, 17 mod 7 = 3 → 2×3 = 6 → <strong>6</strong>.</li></ul>",
            problems: [
              { q: "47 mod 5 = ___", a: 2 },
              { q: "(23 × 17) mod 7 = ___", a: 6 },
              { q: "100 mod 7 = ___", a: 2 },
              { q: "(15 + 28) mod 6 = ___", a: 1 },
              { q: "2¹⁰ mod 7 = ___", a: 2 },
              { q: "3⁴ mod 5 = ___", a: 1 },
              { q: "99 mod 9 = ___", a: 0 },
              { q: "(17 × 23) mod 10 = ___", a: 1 },
              { q: "365 mod 7 = ___", a: 1 },
              { q: "2⁸ mod 3 = ___", a: 1 },
              { q: "50 mod 13 = ___", a: 11 },
              { q: "(34 + 67) mod 11 = ___", a: 2 }
            ]
          },
          {
            id: "10.2.2",
            name: "Applications (Remainders, Last Digits)",
            trick: "<strong>Trick: Last digit of a power depends only on the units digit and the cycle length.</strong><ul><li>Units digit of powers of 2 cycle: 2,4,8,6 (period 4).</li><li>Units digit of powers of 3 cycle: 3,9,7,1 (period 4).</li><li>Units digit of powers of 7 cycle: 7,9,3,1 (period 4).</li><li>Units digit of powers of any number ending in 1: always 1.</li><li>Example: Units digit of 7⁵³ → 53 mod 4 = 1 → same as 7¹ → last digit <strong>7</strong>.</li><li>Example: Units digit of 3⁴⁰ → 40 mod 4 = 0 → same as 3⁴ → last digit <strong>1</strong>.</li></ul>",
            problems: [
              { q: "What is the units digit of 7⁵³?", a: 7 },
              { q: "What is the units digit of 3⁴⁰?", a: 1 },
              { q: "What is the units digit of 2¹⁰⁰?", a: 6 },
              { q: "What is the units digit of 4⁵¹?", a: 4 },
              { q: "What is the units digit of 9⁹⁹?", a: 9 },
              { q: "What is the units digit of 8⁷³?", a: 2 },
              { q: "What is the remainder when 10¹⁰ is divided by 7?", a: 2 },
              { q: "What is the units digit of 6¹⁰⁰?", a: 6 },
              { q: "What is the units digit of 3¹⁰⁰?", a: 1 },
              { q: "What is the units digit of 7¹⁰⁰?", a: 1 },
              { q: "What is the remainder when 2¹⁰ is divided by 3?", a: 1 },
              { q: "What is the units digit of 11²⁰²⁵?", a: 1 }
            ]
          },
          {
            id: "10.2.3",
            name: "Remainders of Expressions and Wilson's Theorem",
            trick: "<strong>Trick: Use modular arithmetic rules to find remainders of complex expressions. Wilson: (p−1)! ≡ −1 (mod p) for prime p.</strong><ul><li>For remainders of products/sums: reduce each piece mod m first.</li><li>Fermat's Little Theorem: if p is prime and gcd(a,p)=1, then aᵖ⁻¹ ≡ 1 (mod p).</li><li>Example: 7¹⁰⁰ mod 5 → 7≡2 mod 5 → 2¹⁰⁰ mod 5 → cycle: 2,4,3,1 (period 4) → 100 mod 4=0 → 1 → <strong>1</strong></li><li>Wilson: (6)! mod 7 = 720 mod 7 = 6 ≡ −1 mod 7. <strong>6! mod 7 = 6.</strong></li><li>Example: What is 14! mod 13? 13 is prime → 12! ≡ −1 (mod 13) → 14! = 14×13×12! ≡ 1×0×(−1) = 0 (mod 13) → <strong>0</strong>.</li></ul>",
            problems: [
              { q: "What is 7¹⁰⁰ mod 5?", a: 1 },
              { q: "What is 6! mod 7?", a: 6 },
              { q: "What is 10¹⁰ mod 9?", a: 1 },
              { q: "What is 3¹⁰⁰ mod 4?", a: 1 },
              { q: "What is (12)! mod 13?", a: 12 },
              { q: "What is 2⁵⁰ mod 7?", a: 2 },
              { q: "What is 5! mod 11?", a: 10 },
              { q: "What is 4⁵⁰ mod 3?", a: 1 },
              { q: "What is 6⁷ mod 7?", a: 6 },
              { q: "What is 11¹⁰ mod 10?", a: 1 },
              { q: "What is (p−1)! mod p for prime p? (general answer)", a: "p−1" },
              { q: "What is 3²⁰ mod 8?", a: 1 }
            ]
          }
        ]
      },
      {
        id: "10.3",
        name: "Applied Math",
        categories: [
          {
            id: "10.3.1",
            name: "Simple Interest and Percent Applications",
            trick: "<strong>Trick: Simple Interest I = P × R × T, where P = principal, R = rate (decimal), T = time (years).</strong><ul><li>Total amount = P + I = P(1 + RT).</li><li>Example: $500 at 6% for 3 years → I = 500 × 0.06 × 3 = <strong>$90</strong>.</li><li>Example: Total = 500 + 90 = <strong>$590</strong>.</li><li>To find rate: R = I / (P × T). To find time: T = I / (P × R).</li><li>Compound interest (annually): A = P(1 + R)^T. For small T, approximate if exact is needed.</li></ul>",
            problems: [
              { q: "$500 invested at 6% simple interest for 3 years. What is the interest earned?", a: 90 },
              { q: "$1000 at 5% simple interest for 2 years. What is the total amount?", a: 1100 },
              { q: "$200 at 10% simple interest for 4 years. What is the interest?", a: 80 },
              { q: "$750 at 8% simple interest for 1 year. What is the total amount?", a: 810 },
              { q: "$400 at 5% simple interest. After how many years is the interest $100?", a: 5 },
              { q: "$600 at 4% simple interest for 3 years. What is the interest?", a: 72 },
              { q: "$1200 at 3% simple interest for 5 years. What is the total?", a: 1380 },
              { q: "Interest of $60 was earned on $300 in 2 years. What was the annual rate?", a: "10%" },
              { q: "$800 at 7% simple interest for 2 years. What is the interest?", a: 112 },
              { q: "$500 compounded annually at 10% for 2 years. What is the total?", a: 605 },
              { q: "$1000 at 6% for 18 months (1.5 years). What is the simple interest?", a: 90 },
              { q: "$250 at 12% simple interest for 1 year. What is the total?", a: 280 }
            ]
          },
          {
            id: "10.3.2",
            name: "Distance, Rate, and Time",
            trick: "<strong>Trick: D = R × T. Rearrange: R = D/T, T = D/R.</strong><ul><li>Always check units are consistent (miles, km; hours, minutes).</li><li>Example: A car travels 60 mph for 2.5 hours → D = 60 × 2.5 = <strong>150 miles</strong>.</li><li>Round trip average speed: if same distance at speed A then speed B, avg = 2AB/(A+B).</li><li>Example: 40 mph going, 60 mph returning → avg = 2(40)(60)/(100) = <strong>48 mph</strong>.</li><li>Catch-up: if A has head start of d miles and B is faster, time to catch = d/(B−A).</li></ul>",
            problems: [
              { q: "A car travels at 60 mph for 2.5 hours. How far does it go?", a: 150 },
              { q: "A train covers 240 miles in 4 hours. What is its speed?", a: 60 },
              { q: "At 45 mph, how long does it take to travel 135 miles?", a: 3 },
              { q: "A cyclist goes 30 mph for 90 minutes. How far does she travel?", a: 45 },
              { q: "A plane flies 600 miles at 400 mph. How long is the flight (in hours)?", a: 1.5 },
              { q: "Car A leaves at 8am at 50 mph. Car B leaves at 9am at 75 mph. Same direction. At what time does B catch A?", a: "11am" },
              { q: "A runner goes 4 mph for 30 min. How far does she run (miles)?", a: 2 },
              { q: "Two cars 300 miles apart drive toward each other at 60 and 90 mph. When do they meet (hours)?", a: 2 },
              { q: "A trip of 180 miles takes 3 hours. What is the average speed?", a: 60 },
              { q: "Going 40 mph and returning at 60 mph over the same route. What is the average speed for the round trip?", a: 48 },
              { q: "A hiker walks 3 mph for 4 hours, then 4 mph for 3 hours. Total distance?", a: 24 },
              { q: "A boat travels 20 miles upstream in 2 hours and returns in 1 hour. What is the boat's speed in still water?", a: 15 }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "11",
    name: "Trigonometry",
    subtopics: [
      {
        id: "11.1",
        name: "Trigonometric Values",
        categories: [
          {
            id: "11.1.1",
            name: "Special Angle Values (0°, 30°, 45°, 60°, 90°)",
            trick: "<strong>Trick: Use the 1-2-√3 (30-60-90) and 1-1-√2 (45-45-90) triangles to derive exact values.</strong><ul><li>sin(0°)=0, cos(0°)=1, tan(0°)=0</li><li>sin(30°)=1/2, cos(30°)=√3/2, tan(30°)=1/√3=√3/3</li><li>sin(45°)=√2/2, cos(45°)=√2/2, tan(45°)=1</li><li>sin(60°)=√3/2, cos(60°)=1/2, tan(60°)=√3</li><li>sin(90°)=1, cos(90°)=0, tan(90°)=undefined</li><li>Memory trick: sin increases 0→1 as angle 0°→90°: 0, 1/2, √2/2, √3/2, 1. Cos is reversed.</li></ul>",
            problems: [
              { q: "sin(30°) = ___", a: "1/2" },
              { q: "cos(60°) = ___", a: "1/2" },
              { q: "tan(45°) = ___", a: 1 },
              { q: "sin(60°) = ___", a: "√3/2" },
              { q: "cos(30°) = ___", a: "√3/2" },
              { q: "tan(30°) = ___", a: "√3/3" },
              { q: "sin(45°) = ___", a: "√2/2" },
              { q: "tan(60°) = ___", a: "√3" },
              { q: "cos(45°) = ___", a: "√2/2" },
              { q: "sin(90°) = ___", a: 1 },
              { q: "cos(0°) = ___", a: 1 },
              { q: "cos(90°) = ___", a: 0 }
            ]
          },
          {
            id: "11.1.2",
            name: "Pythagorean Identities and Basic Trig",
            trick: "<strong>Trick: Memorize sin²θ + cos²θ = 1 and derive the others from it.</strong><ul><li>sin²θ + cos²θ = 1 (always!)</li><li>Divide by cos²θ: tan²θ + 1 = sec²θ</li><li>Divide by sin²θ: 1 + cot²θ = csc²θ</li><li>Reciprocals: csc = 1/sin, sec = 1/cos, cot = 1/tan = cos/sin.</li><li>Example: If sin θ = 3/5 and θ is in Q1, cos θ = 4/5 (3-4-5 triangle).</li><li>Example: If cos θ = 5/13, sin θ = 12/13 (5-12-13 triple).</li></ul>",
            problems: [
              { q: "sin²θ + cos²θ = ___", a: 1 },
              { q: "If sinθ = 3/5 (Q1), what is cosθ?", a: "4/5" },
              { q: "If cosθ = 5/13 (Q1), what is sinθ?", a: "12/13" },
              { q: "tan²θ + 1 = ___", a: "sec²θ" },
              { q: "If sinθ = 4/5 (Q1), what is tanθ?", a: "4/3" },
              { q: "csc(30°) = ___", a: 2 },
              { q: "sec(60°) = ___", a: 2 },
              { q: "cot(45°) = ___", a: 1 },
              { q: "If sinθ = 1/2 and θ is acute, what is cosθ?", a: "√3/2" },
              { q: "If tanθ = 1 and θ is acute, what is sinθ?", a: "√2/2" },
              { q: "sec(30°) = ___", a: "2√3/3" },
              { q: "csc(45°) = ___", a: "√2" }
            ]
          }
        ]
      },
      {
        id: "11.2",
        name: "Trigonometric Formulas",
        categories: [
          {
            id: "11.2.1",
            name: "Sum, Difference, and Double Angle Formulas",
            trick: "<strong>Trick: Memorize sin(A±B) and cos(A±B) — they appear on UIL Number Sense tests.</strong><ul><li>sin(A+B) = sinA cosB + cosA sinB</li><li>sin(A−B) = sinA cosB − cosA sinB</li><li>cos(A+B) = cosA cosB − sinA sinB</li><li>cos(A−B) = cosA cosB + sinA sinB</li><li>Double angle: sin(2A) = 2 sinA cosA; cos(2A) = cos²A − sin²A = 1−2sin²A = 2cos²A−1</li><li>Example: sin(75°) = sin(45°+30°) = (√2/2)(√3/2)+(√2/2)(1/2) = (√6+√2)/4</li></ul>",
            problems: [
              { q: "sin(2A) = ___ (in terms of sinA and cosA)", a: "2sinAcosA" },
              { q: "cos(2A) = ___ (in terms of cosA)", a: "2cos²A−1" },
              { q: "cos(A+B) = ___ (expand)", a: "cosAcosB−sinAsinB" },
              { q: "sin(A+B) = ___ (expand)", a: "sinAcosB+cosAsinB" },
              { q: "cos(2×30°) = ___", a: "1/2" },
              { q: "sin(2×30°) = ___", a: "√3/2" },
              { q: "cos(A−B) = ___ (expand)", a: "cosAcosB+sinAsinB" },
              { q: "sin(A−B) = ___ (expand)", a: "sinAcosB−cosAsinB" },
              { q: "cos(2A) = ___ (in terms of sinA)", a: "1−2sin²A" },
              { q: "cos(2×45°) = ___", a: 0 },
              { q: "sin(2×45°) = ___", a: 1 },
              { q: "sin(60°+45°) − this equals (√6+√2)/4. True or False?", a: "True" }
            ]
          },
          {
            id: "11.2.2",
            name: "Graphs of Sine and Cosine",
            trick: "<strong>Trick: y=A sin(Bx+C)+D. Amplitude=|A|, Period=2π/B, Phase shift=−C/B, Midline=D.</strong><ul><li>Amplitude: maximum distance from midline. |A|.</li><li>Period: one full cycle length. 2π/B.</li><li>Phase shift: horizontal displacement. −C/B (positive = right).</li><li>Vertical shift (midline): D.</li><li>cos(x) = sin(x+π/2): cosine is sine shifted left by π/2.</li><li>Example: y=3sin(2x) → amplitude 3, period π.</li></ul>",
            problems: [
              { q: "What is the amplitude of y = 3sin(2x)?", a: 3 },
              { q: "What is the period of y = sin(2x)?", a: "π" },
              { q: "What is the period of y = cos(x/2)?", a: "4π" },
              { q: "What is the amplitude of y = −5cos(x)?", a: 5 },
              { q: "What is the period of y = sin(πx)?", a: 2 },
              { q: "What is the phase shift of y = sin(x − π/4)?", a: "π/4 (right)" },
              { q: "What is the vertical shift of y = cos(x) + 3?", a: 3 },
              { q: "y = 2sin(3x). What is its period?", a: "2π/3" },
              { q: "What is the maximum value of y = 4cos(x) − 1?", a: 3 },
              { q: "What is the minimum value of y = 2sin(x) + 5?", a: 3 },
              { q: "What is the period of y = tan(x)?", a: "π" },
              { q: "cos(x) = sin(x + ___)?", a: "π/2" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "12",
    name: "Special Topics",
    subtopics: [
      {
        id: "12.1",
        name: "Special Numbers",
        categories: [
          {
            id: "12.1.1",
            name: "Perfect, Abundant, and Deficient Numbers",
            trick: "<strong>Trick: Sum the proper divisors (all divisors except the number itself) and compare to the number.</strong><ul><li>Perfect: sum of proper divisors = n. Examples: 6 (1+2+3=6), 28 (1+2+4+7+14=28), 496, 8128.</li><li>Abundant: sum of proper divisors > n. Example: 12 → 1+2+3+4+6=16 > 12.</li><li>Deficient: sum of proper divisors < n. Example: 10 → 1+2+5=8 < 10.</li><li>All prime numbers are deficient (proper divisors sum to 1).</li><li>Example: Is 18 perfect, abundant, or deficient? → 1+2+3+6+9=21 > 18 → <strong>abundant</strong>.</li></ul>",
            problems: [
              { q: "Is 6 a perfect number? (Yes/No)", a: "Yes" },
              { q: "Is 28 a perfect number? (Yes/No)", a: "Yes" },
              { q: "Is 12 abundant or deficient?", a: "abundant" },
              { q: "Is 10 abundant or deficient?", a: "deficient" },
              { q: "Is 18 perfect, abundant, or deficient?", a: "abundant" },
              { q: "Is 15 perfect, abundant, or deficient?", a: "deficient" },
              { q: "Sum of proper divisors of 6 = ___", a: 6 },
              { q: "Sum of proper divisors of 12 = ___", a: 16 },
              { q: "Is every prime number deficient? (Yes/No)", a: "Yes" },
              { q: "Sum of proper divisors of 28 = ___", a: 28 },
              { q: "Is 24 abundant or deficient?", a: "abundant" },
              { q: "What is the smallest perfect number?", a: 6 }
            ]
          },
          {
            id: "12.1.2",
            name: "Platonic Solids and Euler's Formula",
            trick: "<strong>Trick: Euler's Formula: V − E + F = 2 for any convex polyhedron.</strong><ul><li>5 Platonic solids: Tetrahedron (4F,4V,6E), Cube (6F,8V,12E), Octahedron (8F,6V,12E), Dodecahedron (12F,20V,30E), Icosahedron (20F,12V,30E).</li><li>Euler's: Vertices − Edges + Faces = 2. Always!</li><li>Example: Cube → 8−12+6 = 2 ✓</li><li>Example: Octahedron → 6−12+8 = 2 ✓</li><li>Tetra faces are triangles; Cube faces are squares; Octa faces are triangles; Dodeca faces are pentagons; Icosa faces are triangles.</li></ul>",
            problems: [
              { q: "How many faces does a tetrahedron have?", a: 4 },
              { q: "How many edges does a cube have?", a: 12 },
              { q: "How many vertices does an octahedron have?", a: 6 },
              { q: "How many faces does a dodecahedron have?", a: 12 },
              { q: "How many edges does an icosahedron have?", a: 30 },
              { q: "Euler's formula: V − E + F = ___", a: 2 },
              { q: "A polyhedron has 6 faces and 8 vertices. How many edges?", a: 12 },
              { q: "A polyhedron has 4 faces and 4 vertices. How many edges?", a: 6 },
              { q: "How many vertices does a dodecahedron have?", a: 20 },
              { q: "How many faces does an icosahedron have?", a: 20 },
              { q: "What shape are the faces of an icosahedron?", a: "triangles" },
              { q: "What shape are the faces of a dodecahedron?", a: "pentagons" }
            ]
          },
          {
            id: "12.1.3",
            name: "Pentagonal and Other Figurate Numbers",
            trick: "<strong>Trick: Pentagonal numbers: P(n) = n(3n−1)/2. Hexagonal: H(n) = n(2n−1).</strong><ul><li>Triangular: T(n) = n(n+1)/2 → 1,3,6,10,15,21,28,...</li><li>Square: n² → 1,4,9,16,25,...</li><li>Pentagonal: P(n) = n(3n−1)/2 → 1,5,12,22,35,51,70,...</li><li>Hexagonal: H(n) = n(2n−1) → 1,6,15,28,45,66,...</li><li>Note: Every hexagonal number is also triangular.</li><li>Example: 5th pentagonal number = 5(14)/2 = 35.</li></ul>",
            problems: [
              { q: "What is the 4th pentagonal number?", a: 22 },
              { q: "What is the 5th pentagonal number?", a: 35 },
              { q: "What is the 3rd pentagonal number?", a: 12 },
              { q: "What is the 4th hexagonal number?", a: 28 },
              { q: "What is the 5th hexagonal number?", a: 45 },
              { q: "What is the 2nd pentagonal number?", a: 5 },
              { q: "What is the 6th pentagonal number?", a: 51 },
              { q: "What is the 3rd hexagonal number?", a: 15 },
              { q: "Is every hexagonal number also triangular? (Yes/No)", a: "Yes" },
              { q: "What is the 7th pentagonal number?", a: 70 },
              { q: "What is the 6th hexagonal number?", a: 66 },
              { q: "What is the 8th pentagonal number?", a: 92 }
            ]
          }
        ]
      },
      {
        id: "12.2",
        name: "Binomial Expansion and Complex Numbers",
        categories: [
          {
            id: "12.2.1",
            name: "Binomial Theorem and Coefficients",
            trick: "<strong>Trick: Sum of coefficients of (x+y)ⁿ = 2ⁿ. Number of terms = n+1. Use Pascal's triangle for small n.</strong><ul><li>Sum of all coefficients: substitute x=1, y=1 → 2ⁿ.</li><li>Sum of coefficients of (x+1)ⁿ with x=1: also 2ⁿ.</li><li>Alternating sum of coefficients (x=1, y=−1): (1−1)ⁿ = 0 for n≥1.</li><li>Middle term of (x+y)ⁿ for even n: C(n, n/2)·xⁿ/²·yⁿ/².</li><li>Example: Sum of coefficients of (x+y)⁵ = 2⁵ = <strong>32</strong>.</li><li>Example: 4th term of (x+2)⁶ = C(6,3)·x³·2³ = 20·8·x³ = 160x³.</li></ul>",
            problems: [
              { q: "What is the sum of the coefficients of (x+y)⁵?", a: 32 },
              { q: "What is the sum of the coefficients of (x+y)⁸?", a: 256 },
              { q: "How many terms are in the expansion of (x+y)⁷?", a: 8 },
              { q: "What is the sum of the coefficients of (2x+3)⁴ (set x=1)?", a: 625 },
              { q: "What is the 3rd row of Pascal's triangle?", a: "1 3 3 1" },
              { q: "What is C(5,2)?", a: 10 },
              { q: "What is the coefficient of x³ in (x+1)⁵?", a: 10 },
              { q: "What is the sum of all binomial coefficients C(6,0)+C(6,1)+...+C(6,6)?", a: 64 },
              { q: "What is the coefficient of x²y³ in (x+y)⁵?", a: 10 },
              { q: "In (x+y)⁶, what is the coefficient of x³y³?", a: 20 },
              { q: "What is C(7,3)?", a: 35 },
              { q: "The alternating sum C(n,0)−C(n,1)+C(n,2)−... for n≥1 equals ___", a: 0 }
            ]
          },
          {
            id: "12.2.2",
            name: "Complex Numbers",
            trick: "<strong>Trick: i = √(−1), i²=−1, i³=−i, i⁴=1. Cycle repeats every 4.</strong><ul><li>Powers of i: iⁿ depends on n mod 4: 0→1, 1→i, 2→−1, 3→−i.</li><li>Example: i⁵⁷ → 57 mod 4 = 1 → i⁵⁷ = <strong>i</strong>.</li><li>(a+bi)(c+di) = (ac−bd) + (ad+bc)i.</li><li>|a+bi| = √(a²+b²). Conjugate: a+bi → a−bi. Product with conjugate = a²+b².</li><li>Example: (3+2i)(1−i) = (3+2)+(−3+2)i = 5−i.</li><li>Example: (2+3i)² = 4+12i−9 = −5+12i.</li></ul>",
            problems: [
              { q: "i² = ___", a: -1 },
              { q: "i³ = ___", a: "-i" },
              { q: "i⁴ = ___", a: 1 },
              { q: "i⁵⁷ = ___", a: "i" },
              { q: "i¹⁰⁰ = ___", a: 1 },
              { q: "(3+2i)(1−i) = ___", a: "5−i" },
              { q: "|3+4i| = ___", a: 5 },
              { q: "(2+3i)² = ___", a: "−5+12i" },
              { q: "i²⁰²⁵ = ___", a: "i" },
              { q: "What is the conjugate of 5−3i?", a: "5+3i" },
              { q: "(2+i)(2−i) = ___", a: 5 },
              { q: "i⁴² = ___", a: -1 }
            ]
          }
        ]
      },
      {
        id: "12.3",
        name: "Unit Conversions",
        categories: [
          {
            id: "12.3.1",
            name: "Length, Area, and Volume Conversions",
            trick: "<strong>Trick: Memorize key conversion factors: 1 ft=12 in, 1 yd=3 ft, 1 mi=5280 ft=1760 yd.</strong><ul><li>Length: 1 foot = 12 inches; 1 yard = 3 feet = 36 inches; 1 mile = 5280 feet = 1760 yards.</li><li>Area: 1 sq ft = 144 sq in; 1 sq yd = 9 sq ft; 1 acre = 43,560 sq ft.</li><li>Volume: 1 cu ft = 1728 cu in; 1 cu yd = 27 cu ft.</li><li>Metric: 1 km = 1000 m; 1 m = 100 cm; 1 cm = 10 mm.</li><li>1 mile ≈ 1.609 km; 1 inch = 2.54 cm.</li></ul>",
            problems: [
              { q: "How many inches are in 3 feet?", a: 36 },
              { q: "How many feet are in 1 mile?", a: 5280 },
              { q: "How many feet are in 2 yards?", a: 6 },
              { q: "How many square inches are in 1 square foot?", a: 144 },
              { q: "How many cubic inches are in 1 cubic foot?", a: 1728 },
              { q: "How many yards are in 1 mile?", a: 1760 },
              { q: "How many square feet are in 1 square yard?", a: 9 },
              { q: "How many cm are in 1 inch?", a: 2.54 },
              { q: "How many meters are in 1 km?", a: 1000 },
              { q: "How many feet are in 5280 yards?", a: 15840 },
              { q: "How many square feet are in 1 acre?", a: 43560 },
              { q: "How many cubic feet are in 1 cubic yard?", a: 27 }
            ]
          },
          {
            id: "12.3.2",
            name: "Weight, Fluid, and Temperature Conversions",
            trick: "<strong>Trick: F = (9/5)C + 32. C = (5/9)(F−32). Fluid: 1 gallon = 4 quarts = 8 pints = 16 cups. Weight: 1 lb = 16 oz; 1 ton = 2000 lbs.</strong><ul><li>Temperature: to convert C→F: multiply by 9/5 then add 32. F→C: subtract 32 then multiply by 5/9.</li><li>Key temps: 0°C=32°F (freezing); 100°C=212°F (boiling); 37°C≈98.6°F (body).</li><li>Fluid: 1 gal = 4 qt = 8 pt = 16 cups = 128 fl oz.</li><li>Weight: 1 lb = 16 oz; 1 stone = 14 lbs; 1 short ton = 2000 lbs; 1 metric ton = 1000 kg.</li><li>Speed: 60 mph = 88 ft/s.</li></ul>",
            problems: [
              { q: "Convert 100°C to Fahrenheit.", a: 212 },
              { q: "Convert 32°F to Celsius.", a: 0 },
              { q: "Convert 37°C to Fahrenheit.", a: 98.6 },
              { q: "How many quarts are in 3 gallons?", a: 12 },
              { q: "How many pints are in 1 gallon?", a: 8 },
              { q: "How many ounces are in 2 pounds?", a: 32 },
              { q: "How many cups are in 1 gallon?", a: 16 },
              { q: "Convert 212°F to Celsius.", a: 100 },
              { q: "How many pounds are in 1 short ton?", a: 2000 },
              { q: "Convert 20°C to Fahrenheit.", a: 68 },
              { q: "How many fluid ounces are in 1 gallon?", a: 128 },
              { q: "60 mph is equal to how many feet per second?", a: 88 }
            ]
          }
        ]
      },
      {
        id: "12.4",
        name: "π, e, and Special Means",
        categories: [
          {
            id: "12.4.1",
            name: "π and e Approximations",
            trick: "<strong>Trick: Memorize key approximations: π ≈ 3.14159 ≈ 22/7. e ≈ 2.71828.</strong><ul><li>π ≈ 3.14159265... The fraction 22/7 ≈ 3.1429 is slightly larger than π.</li><li>Better: 355/113 ≈ 3.14159292 (very close!).</li><li>e ≈ 2.71828. e is the base of natural logarithm.</li><li>e = 1 + 1/1! + 1/2! + 1/3! + ... = 2.71828...</li><li>Common: e² ≈ 7.389; e³ ≈ 20.09; ln(2) ≈ 0.693; ln(10) ≈ 2.303.</li><li>π² ≈ 9.87; √π ≈ 1.772.</li></ul>",
            problems: [
              { q: "What fraction approximates π? (simplest common approximation)", a: "22/7" },
              { q: "π ≈ ___ (5 decimal places)", a: "3.14159" },
              { q: "e ≈ ___ (5 decimal places)", a: "2.71828" },
              { q: "What is π² to the nearest tenth?", a: "9.9" },
              { q: "Is 22/7 greater than or less than π?", a: "greater" },
              { q: "ln(e) = ___", a: 1 },
              { q: "e⁰ = ___", a: 1 },
              { q: "Which is larger: e or π?", a: "π" },
              { q: "What is 355/113 an approximation of?", a: "π" },
              { q: "ln(1) = ___", a: 0 },
              { q: "What is π to the nearest hundredth?", a: "3.14" },
              { q: "e² ≈ ___ (nearest whole number)", a: 7 }
            ]
          },
          {
            id: "12.4.2",
            name: "Geometric and Harmonic Means",
            trick: "<strong>Trick: Geometric mean of a and b = √(ab). Harmonic mean = 2ab/(a+b).</strong><ul><li>Arithmetic Mean (AM) = (a+b)/2.</li><li>Geometric Mean (GM) = √(ab). For n numbers: (a₁·a₂·...·aₙ)^(1/n).</li><li>Harmonic Mean (HM) = 2ab/(a+b) for two numbers. Always: HM ≤ GM ≤ AM.</li><li>Example: GM of 4 and 9 = √36 = <strong>6</strong>.</li><li>Example: HM of 4 and 12 = 2(4)(12)/(4+12) = 96/16 = <strong>6</strong>.</li><li>HM is used for average rates (e.g., same distance at two speeds).</li></ul>",
            problems: [
              { q: "What is the geometric mean of 4 and 9?", a: 6 },
              { q: "What is the geometric mean of 2 and 8?", a: 4 },
              { q: "What is the harmonic mean of 4 and 12?", a: 6 },
              { q: "What is the geometric mean of 3 and 27?", a: 9 },
              { q: "What is the harmonic mean of 3 and 6?", a: 4 },
              { q: "What is the geometric mean of 5 and 20?", a: 10 },
              { q: "What is the harmonic mean of 2 and 3?", a: "12/5" },
              { q: "What is the geometric mean of 1 and 100?", a: 10 },
              { q: "Geometric mean of 16 and 25 = ___", a: 20 },
              { q: "Harmonic mean of 4 and 4 = ___", a: 4 },
              { q: "A car travels 60 mph one way and 40 mph back. What is the average speed?", a: 48 },
              { q: "For any two positive numbers, which is always smallest: AM, GM, or HM?", a: "HM" }
            ]
          }
        ]
      },
      {
        id: "12.5",
        name: "Fibonacci Sequences",
        categories: [
          {
            id: "12.5.1",
            name: "Fibonacci Sequence and Basic Properties",
            trick: "<strong>Trick: F₁=1, F₂=1, Fₙ=Fₙ₋₁+Fₙ₋₂. Memorize through F₁₂=144.</strong><ul><li>Sequence: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, ...</li><li>Sum of first n Fibonacci numbers = Fₙ₊₂ − 1.</li><li>Example: 1+1+2+3+5+8 = F₈−1 = 21−1 = <strong>20</strong>.</li><li>Every 3rd Fibonacci number is even (F₃=2, F₆=8, F₉=34, ...).</li><li>Every 4th is divisible by 3 (F₄=3, F₈=21, F₁₂=144).</li></ul>",
            problems: [
              { q: "What is the 7th Fibonacci number?", a: 13 },
              { q: "What is the 10th Fibonacci number?", a: 55 },
              { q: "What is the 12th Fibonacci number?", a: 144 },
              { q: "1 + 1 + 2 + 3 + 5 + 8 = ___", a: 20 },
              { q: "What is F₈ (8th Fibonacci number)?", a: 21 },
              { q: "F₅ = ___", a: 5 },
              { q: "F₁ + F₂ + F₃ + ... + F₆ = ___", a: 20 },
              { q: "Is every 3rd Fibonacci number even? (Yes/No)", a: "Yes" },
              { q: "What is F₁₁?", a: 89 },
              { q: "What is F₉?", a: 34 },
              { q: "1 + 1 + 2 + 3 + 5 + 8 + 13 = ___", a: 33 },
              { q: "What is the sum of the first 10 Fibonacci numbers?", a: 143 }
            ]
          },
          {
            id: "12.5.2",
            name: "Fibonacci Identities and Special Properties",
            trick: "<strong>Trick: Cassini's Identity: Fₙ₋₁×Fₙ₊₁ − Fₙ² = (−1)ⁿ. Golden Ratio φ = (1+√5)/2 ≈ 1.618.</strong><ul><li>Cassini example (n=4): F₃×F₅ − F₄² = 2×5 − 9 = 1 = (−1)⁴. ✓</li><li>GCD property: gcd(Fₘ, Fₙ) = F_{gcd(m,n)}.</li><li>φ² = φ+1. Also 1/φ = φ−1 ≈ 0.618.</li><li>Lucas numbers: L₁=1, L₂=3, Lₙ=Lₙ₋₁+Lₙ₋₂: 1,3,4,7,11,18,29,47,...</li><li>Binet's formula: Fₙ ≈ φⁿ/√5 for large n.</li></ul>",
            problems: [
              { q: "Verify Cassini: F₃×F₅ − F₄² = ___", a: 1 },
              { q: "What is the Golden Ratio φ to 3 decimal places?", a: "1.618" },
              { q: "φ² = ___", a: "φ+1" },
              { q: "1/φ = φ − ___", a: 1 },
              { q: "gcd(F₆, F₄) = F_{gcd(6,4)} = F₂ = ___", a: 1 },
              { q: "F₄×F₆ − F₅² = ___", a: -1 },
              { q: "What are the first 5 Lucas numbers?", a: "1,3,4,7,11" },
              { q: "F₁² + F₂² + F₃² + F₄² = ___", a: 15 },
              { q: "Is gcd(F₁₂, F₈) = F₄? (Yes/No)", a: "Yes" },
              { q: "φ × (φ−1) = ___", a: 1 },
              { q: "What is L₆ (6th Lucas number)?", a: 18 },
              { q: "Which Fibonacci number is closest to φ¹⁰/√5?", a: 55 }
            ]
          }
        ]
      },
      {
        id: "12.6",
        name: "Advanced Formulas",
        categories: [
          {
            id: "12.6.1",
            name: "Sum of Reciprocals of Triangular Numbers",
            trick: "<strong>Trick: 1/Tₙ = 2/(n(n+1)) = 2(1/n − 1/(n+1)). Telescoping: Σ 1/Tₙ from 1 to N = 2N/(N+1).</strong><ul><li>Triangular numbers: Tₙ = n(n+1)/2, so 1/Tₙ = 2/(n(n+1)).</li><li>Sum telescopes: 1/T₁+1/T₂+...+1/Tₙ = 2·(1−1/(n+1)) = 2n/(n+1).</li><li>Example: 1/1+1/3+1/6+1/10 = 2×4/5 = <strong>8/5</strong>.</li><li>As n→∞ the sum approaches 2.</li></ul>",
            problems: [
              { q: "1/T₁ + 1/T₂ = 1/1 + 1/3 = ___", a: "4/3" },
              { q: "1/T₁ + 1/T₂ + 1/T₃ = ___", a: "3/2" },
              { q: "1/1 + 1/3 + 1/6 + 1/10 = ___", a: "8/5" },
              { q: "Sum 1/Tₙ from n=1 to n=4 = ___", a: "8/5" },
              { q: "What does Σ 1/Tₙ (n=1 to ∞) converge to?", a: 2 },
              { q: "1/T₂ = 1/3. Using the formula, 1/T₂ = 2/(2×3) = ___", a: "1/3" },
              { q: "Sum 1/Tₙ for n=1 to 9 = ___", a: "9/5" },
              { q: "What is 2N/(N+1) for N=4?", a: "8/5" },
              { q: "T₅ = ___", a: 15 },
              { q: "1/T₃ = ___", a: "1/6" },
              { q: "Sum 1/Tₙ for n=1 to 99 = ___", a: "99/50" },
              { q: "Sum 1/Tₙ for n=1 to 19 = ___", a: "19/10" }
            ]
          },
          {
            id: "12.6.2",
            name: "Special Fraction Identities",
            trick: "<strong>Trick: a²−b² = (a+b)(a−b); a/b + b/a minimum is 2; x+1/x=k → x²+1/x² = k²−2.</strong><ul><li>Difference of squares: a²−b² = (a+b)(a−b). Use to simplify fraction differences.</li><li>Example: (9²−5²)/(9+5) = (9−5) = 4.</li><li>Sum identity: a/b + b/a = (a²+b²)/(ab). Minimum value is 2 (when a=b).</li><li>Useful: if x + 1/x = k, then x² + 1/x² = k² − 2.</li><li>Example: x+1/x=3 → x²+1/x² = 9−2 = <strong>7</strong>.</li></ul>",
            problems: [
              { q: "7/8 = 1 − ___", a: "1/8" },
              { q: "3/4 + 4/3 = ___", a: "25/12" },
              { q: "(a+b)(a−b) = ___", a: "a²−b²" },
              { q: "(9²−5²)/(9+5) = ___", a: 4 },
              { q: "What is the minimum value of x/y + y/x for x,y>0?", a: 2 },
              { q: "a/(a+1) = 1 − ___", a: "1/(a+1)" },
              { q: "(10²−8²)/(10+8) = ___", a: 2 },
              { q: "5/4 = 1 + ___", a: "1/4" },
              { q: "(100−49)/(10+7) = ___", a: 3 },
              { q: "2/3 + 3/2 = ___", a: "13/6" },
              { q: "(7²−3²)/(7−3) = ___", a: 10 },
              { q: "If x + 1/x = 3, what is x² + 1/x²?", a: 7 }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "13",
    name: "Calculus",
    subtopics: [
      {
        id: "13.1",
        name: "Limits",
        categories: [
          {
            id: "13.1.1",
            name: "Basic Limits and Continuity",
            trick: "<strong>Trick: Substitute first. If 0/0, factor and cancel. Key: lim sin(x)/x = 1 as x→0.</strong><ul><li>Direct substitution: lim_{x→a} f(x) = f(a) if f is continuous at a.</li><li>0/0 form: factor and cancel. Example: lim_{x→2}(x²−4)/(x−2) = lim(x+2) = <strong>4</strong>.</li><li>Important limits: lim_{x→0} sin(x)/x = 1; lim_{x→∞}(1+1/x)^x = e.</li><li>Rational limit at ∞: divide by highest power of x.</li><li>L'Hôpital (0/0 or ∞/∞): differentiate top and bottom separately.</li></ul>",
            problems: [
              { q: "lim_{x→2} (x²−4)/(x−2) = ___", a: 4 },
              { q: "lim_{x→0} sin(x)/x = ___", a: 1 },
              { q: "lim_{x→3} (x²−9)/(x−3) = ___", a: 6 },
              { q: "lim_{x→∞} (2x+1)/(x+5) = ___", a: 2 },
              { q: "lim_{x→0} (1+x)^(1/x) = ___", a: "e" },
              { q: "lim_{x→1} (x²−1)/(x−1) = ___", a: 2 },
              { q: "lim_{x→4} √x = ___", a: 2 },
              { q: "lim_{x→∞} 1/x = ___", a: 0 },
              { q: "lim_{x→0} (sin 3x)/(3x) = ___", a: 1 },
              { q: "lim_{x→5} (x²−25)/(x−5) = ___", a: 10 },
              { q: "lim_{x→∞} (3x²+2)/(x²+1) = ___", a: 3 },
              { q: "lim_{x→0} tan(x)/x = ___", a: 1 }
            ]
          }
        ]
      },
      {
        id: "13.2",
        name: "Derivatives",
        categories: [
          {
            id: "13.2.1",
            name: "Power Rule and Basic Derivatives",
            trick: "<strong>Trick: d/dx[xⁿ] = nxⁿ⁻¹. d/dx[sin x]=cos x. d/dx[eˣ]=eˣ. d/dx[ln x]=1/x.</strong><ul><li>Power rule: d/dx[xⁿ] = nxⁿ⁻¹. d/dx[constant] = 0.</li><li>d/dx[sin x]=cos x; d/dx[cos x]=−sin x; d/dx[tan x]=sec²x.</li><li>d/dx[eˣ]=eˣ; d/dx[ln x]=1/x.</li><li>Chain rule: d/dx[f(g(x))] = f'(g(x))·g'(x).</li><li>Product rule: d/dx[uv] = u'v + uv'.</li><li>Example: d/dx[3x⁴−2x²+5] = 12x³−4x.</li></ul>",
            problems: [
              { q: "d/dx[x⁵] = ___", a: "5x⁴" },
              { q: "d/dx[3x² + 2x] = ___", a: "6x+2" },
              { q: "d/dx[sin x] = ___", a: "cos x" },
              { q: "d/dx[eˣ] = ___", a: "eˣ" },
              { q: "d/dx[ln x] = ___", a: "1/x" },
              { q: "d/dx[cos x] = ___", a: "−sin x" },
              { q: "d/dx[x³ − 4x + 7] = ___", a: "3x²−4" },
              { q: "d/dx[√x] = ___", a: "1/(2√x)" },
              { q: "d/dx[1/x] = ___", a: "−1/x²" },
              { q: "If f(x) = x⁴, what is f'(2)?", a: 32 },
              { q: "d/dx[x²·sin x] using product rule = ___", a: "2x sin x + x² cos x" },
              { q: "d/dx[e^(3x)] = ___", a: "3e^(3x)" }
            ]
          },
          {
            id: "13.2.2",
            name: "Applications of Derivatives",
            trick: "<strong>Trick: Critical points where f'=0. f''>0 → local min; f''<0 → local max.</strong><ul><li>Solve f'(x)=0 to find critical points.</li><li>Second derivative test: f''(c)>0 → local min; f''(c)<0 → local max.</li><li>Slope of tangent at x=a: m=f'(a). Tangent line: y−f(a)=f'(a)(x−a).</li><li>Example: f(x)=x³−3x → f'(x)=3x²−3=0 → x=±1. f''(1)=6>0 → min; f''(−1)=−6<0 → max.</li><li>Velocity = d(position)/dt; acceleration = d²(position)/dt².</li></ul>",
            problems: [
              { q: "f(x) = x² − 4x + 3. Where does f'(x) = 0?", a: "x=2" },
              { q: "f(x) = x³ − 3x. What are the critical points?", a: "x=1 and x=−1" },
              { q: "What is the slope of y = x³ at x = 2?", a: 12 },
              { q: "f(x) = x² − 6x. What is the minimum value?", a: -9 },
              { q: "f(x) = x². What is the equation of the tangent at x=3?", a: "y=6x−9" },
              { q: "f(x) = 3x² − 12x + 5. Find the vertex (minimum x-value).", a: 2 },
              { q: "If position is s(t) = t³ − 3t, velocity at t=2 is ___", a: 9 },
              { q: "f(x) = x³ − 3x. f''(x) at x=1 = ___", a: 6 },
              { q: "At a local max, f'' is ___ (positive/negative)", a: "negative" },
              { q: "f(x) = x⁴. At x=0: local min or max?", a: "local min" },
              { q: "If f'(x) > 0 on an interval, f is ___ (increasing/decreasing)", a: "increasing" },
              { q: "At a local minimum, f' changes from ___ to ___", a: "negative to positive" }
            ]
          }
        ]
      },
      {
        id: "13.3",
        name: "Integration",
        categories: [
          {
            id: "13.3.1",
            name: "Basic Antiderivatives and Indefinite Integrals",
            trick: "<strong>Trick: ∫xⁿ dx = xⁿ⁺¹/(n+1)+C (n≠−1). ∫sin x dx = −cos x+C. ∫eˣ dx = eˣ+C.</strong><ul><li>Power rule: ∫xⁿ dx = xⁿ⁺¹/(n+1)+C for n≠−1. ∫1/x dx = ln|x|+C.</li><li>∫sin x dx = −cos x+C; ∫cos x dx = sin x+C.</li><li>∫eˣ dx = eˣ+C; ∫k dx = kx+C.</li><li>Sum rule: integrate term by term.</li><li>Example: ∫(3x²+2x) dx = x³+x²+C.</li></ul>",
            problems: [
              { q: "∫x³ dx = ___", a: "x⁴/4+C" },
              { q: "∫cos x dx = ___", a: "sin x+C" },
              { q: "∫eˣ dx = ___", a: "eˣ+C" },
              { q: "∫1/x dx = ___", a: "ln|x|+C" },
              { q: "∫sin x dx = ___", a: "−cos x+C" },
              { q: "∫3x² dx = ___", a: "x³+C" },
              { q: "∫5 dx = ___", a: "5x+C" },
              { q: "∫(2x + 3) dx = ___", a: "x²+3x+C" },
              { q: "∫x^(1/2) dx = ___", a: "(2/3)x^(3/2)+C" },
              { q: "∫(3x² + 2x + 1) dx = ___", a: "x³+x²+x+C" },
              { q: "What is the antiderivative of 1/x²?", a: "−1/x+C" },
              { q: "∫e^(2x) dx = ___", a: "(1/2)e^(2x)+C" }
            ]
          },
          {
            id: "13.3.2",
            name: "Definite Integrals and Area",
            trick: "<strong>Trick: ∫_a^b f(x)dx = F(b)−F(a) where F is the antiderivative (Fundamental Theorem).</strong><ul><li>Find the antiderivative F(x), compute F(b)−F(a).</li><li>Geometric meaning: net area between curve and x-axis.</li><li>Example: ∫_0^3 x² dx = [x³/3]_0^3 = 9−0 = <strong>9</strong>.</li><li>Example: ∫_0^π sin x dx = [−cos x]_0^π = 1+1 = <strong>2</strong>.</li><li>Area between curves: ∫[top−bottom] dx on [a,b].</li></ul>",
            problems: [
              { q: "∫_0^3 x² dx = ___", a: 9 },
              { q: "∫_0^π sin x dx = ___", a: 2 },
              { q: "∫_1^2 2x dx = ___", a: 3 },
              { q: "∫_0^1 eˣ dx = ___", a: "e−1" },
              { q: "∫_0^2 (2x+1) dx = ___", a: 6 },
              { q: "∫_0^π cos x dx = ___", a: 0 },
              { q: "∫_1^4 √x dx = ___", a: "14/3" },
              { q: "∫_0^2 x³ dx = ___", a: 4 },
              { q: "∫_0^1 x⁴ dx = ___", a: "1/5" },
              { q: "∫_1^e (1/x) dx = ___", a: 1 },
              { q: "∫_0^1 (x² + x) dx = ___", a: "5/6" },
              { q: "∫_0^2 3 dx = ___", a: 6 }
            ]
          }
        ]
      }
    ]
  }
];
