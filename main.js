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

function test(identifier, category = null) {
  if (!category) {
    console.log( 'Test',
      stockMarket.stocks.find((stock) => {
        return stock.name === identifier || stock.id === identifier;
      })
    );
  } else {
    console.log( 'Test',
      stockMarket.stocks.filter((stock) => {
        return stock.category === category;
      }).slice(0,5)
    );
  }
}



function userMenu() {
    console.log('WELCOME TO THE STOCKS MARKET');
    const userChoose = Number(input('You can choose what to do - 1.Search for a stock by name or id 2.Show all stocks above or below a given price 3.Buy or sell a stock 4.Exit : '));

    if (userChoose > 0 && userChoose <= 4) {
        if (userChoose === 1) {
            const identifier = input('Enter identifier: ')
            console.log(searchStock(identifier))
        } else if (userChoose === 2) {
            const price = Number(input('Enter the price: '))
            const above = Number(input('1 is above , 0 is below: '))
            if (above === 0 || above === 1) {
                console.log(filterStocksByPrice(price,above))
            }
        } else if (userChoose === 3) {
            const operation = input('Enter the operation (buy or sell): ')
            const identifier = input('Enter identifier: ')
            test(identifier)
            OperateOnStock(operation,identifier)
            test(identifier)
        } else if (userChoose === 4) {
            console.log('Bye Bye');
        }
    }
}

userMenu()