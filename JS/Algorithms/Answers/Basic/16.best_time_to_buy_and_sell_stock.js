/*
Best Time to Buy and Sell Stock (unit 2: sliding window)

Given an array prices where prices[i] is a stock's price on day i, choose one
day to buy and a later day to sell. Return the biggest profit you can make,
or 0 if you can't make any.

prices = [7, 1, 5, 3, 6, 4]  ->  5   (buy at 1, sell at 6)
prices = [7, 6, 4, 3, 1]     ->  0

Constraints: 1 <= prices.length <= 10^5, 0 <= prices[i] <= 10^4

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace [7, 1, 5, 3, 6, 4] by hand, then one edge case.
*/

/*
 * Best Time to Buy and Sell Stock.
 * You are given an array prices where prices[i] is the price of a given stock on the ith day.
 * You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.
 * Return the maximum profit you can achieve from this transaction.
 * If you cannot achieve any profit, return 0.
 */
const maxProfit = (prices) => {
    let i = 0,
        j = 1,
        maxVal = 0;
    
    while (j < prices.length) {
        // Move the window forward.
        if (prices[i] >= prices[j]) {
            i = j;
        }
        
        // Check if the growth has provided a larger value and set it.
        maxVal = Math.max(prices[j] - prices[i], maxVal);
        
                
        // Grow the window.
        j++;
    }
    
    return maxVal;
};

module.exports = { maxProfit };
