import data from "./data/data.js";
import input from "analiza-sync";

const stockMarket = data;

function searchStock(identifier) {
  const stocks = stockMarket.stocks.filter((stock) => {
    return stock.name === identifier || stock.id === identifier;
  });
  if (!stocks.length) {
    console.log("No Stocks has Found");
  }
  return stocks;
}

function filterStocksByPrice(givenPrice, above) {
  if (typeof givenPrice === "number") {
    const stocks = stockMarket.stocks.filter((stock) => {
      if (above) {
        return stock.currentPrice > givenPrice;
      } else {
        return stock.currentPrice < givenPrice;
      }
    });
    if (!stocks.length) {
      console.log("No Stocks has Found");
    }
    return stocks;
  }
}

function OperateOnStock(operation, identifier) {
  if (operation != "buy" && operation != "sell") {
    console.log("Invalid operation");
    return;
  }
  const stockIdx = stockMarket.stocks.findIndex((stock) => {
    return stock.name === identifier || stock.id === identifier;
  });
  if (!(stockIdx >= 0)) {
    console.log("Invalid identifier");
    return;
  } else {
    const amount = Number(
      input(`how many stocks do you want to ${operation}? : `)
    );
    if (operation === "buy") {
      const availble = stockMarket.stocks[stockIdx].availableStocks;
      if (availble - amount < 0) {
        console.log("Not enough stocks availble");
        return;
      } else {
        stockMarket.stocks[stockIdx].availableStocks -= amount;
        const currentPrice = stockMarket.stocks[stockIdx].currentPrice;
        stockMarket.stocks[stockIdx].previousPrices.push(currentPrice);
        stockMarket.stocks[stockIdx].currentPrice *= 1.05;
        const category = stockMarket.stocks[stockIdx].category;
        stockMarket.stocks.forEach((stock) => {
          if (stock.category === category && (stock.id != identifier && stock.name != identifier)) {
            const currentPrice = stock.currentPrice;
            stock.previousPrices.push(currentPrice);
            stock.currentPrice *= 1.01;
          }
        });
      }
    } else {
      stockMarket.stocks[stockIdx].availableStocks += amount;
      stockMarket.stocks[stockIdx].currentPrice *= 0.95;
      const category = stockMarket.stocks[stockIdx].category;
      stockMarket.stocks.forEach((stock) => {
        if (stock.category === category) {
          const currentPrice = stock.currentPrice;
          stock.previousPrices.push(currentPrice);
          stock.currentPrice *= 0.99;
        }
      });
    }
  }
}

test("v3b9qte");
test("v3b9qte", "green energy");
OperateOnStock("buy", "v3b9qte");
test("v3b9qte");
test("v3b9qte", "green energy");

function test(identifier, category = null) {
  if (!category) {
    console.log(
      stockMarket.stocks.find((stock) => {
        return stock.name === identifier || stock.id === identifier;
      })
    );
  } else {
    console.log(
      stockMarket.stocks.filter((stock) => {
        return stock.category === category;
      }).slice(0,5)
    );
  }
}
