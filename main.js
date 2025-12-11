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
    console.log("Invalid identifier \n");
    return;
  } else {
    const amount = Number(
      input(`how many stocks do you want to ${operation}? : `)
    );
    if (operation === "buy") {
      const availble = stockMarket.stocks[stockIdx].availableStocks;
      if (availble - amount < 0) {
        console.log("Not enough stocks availble \n");
        return;
      } else {
        stockMarket.stocks[stockIdx].availableStocks -= amount;
        const currentPrice = stockMarket.stocks[stockIdx].currentPrice;
        stockMarket.stocks[stockIdx].previousPrices.push(currentPrice);
        stockMarket.stocks[stockIdx].currentPrice *= 1.05;
        console.log('availableStocks was updated and price of this stock is up by 5 % \n');
        const category = stockMarket.stocks[stockIdx].category;
        stockMarket.stocks.forEach((stock) => {
          if (
            stock.category === category &&
            stock.id != identifier &&
            stock.name != identifier
          ) {
            const currentPrice = stock.currentPrice;
            stock.previousPrices.push(currentPrice);
            stock.currentPrice *= 1.01;
          }
        });
        console.log('price of all the stocks of the same category is up by 1 % \n');
      }
    } else {
      stockMarket.stocks[stockIdx].availableStocks += amount;
      stockMarket.stocks[stockIdx].currentPrice *= 0.95;
      console.log('availableStocks was updated and price of this stock is down by 5 % \n');
      const category = stockMarket.stocks[stockIdx].category;
      stockMarket.stocks.forEach((stock) => {
        if (stock.category === category) {
          const currentPrice = stock.currentPrice;
          stock.previousPrices.push(currentPrice);
          stock.currentPrice *= 0.99;
        }
      })
      console.log('price of all the stocks of the same category is down by 1 % \n');
    }
    const date = new Date
    stockMarket.lastUpdated = date.getTime()
  }
}

function test(identifier, category = null) {
  if (!category) {
    console.log(
      "Test",
      stockMarket.stocks.find((stock) => {
        return stock.name === identifier || stock.id === identifier;
      })
    );
  } else {
    console.log(
      "Test",
      stockMarket.stocks
        .filter((stock) => {
          return stock.category === category;
        })
        .slice(0, 5)
    );
  }
}

function userMenu() {
  console.log("WELCOME TO THE STOCKS MARKET");

  let active = true;
  while (active) {
    const userChoose = Number(
      input(
        "You can choose what to do -  \n 1.Search for a stock by name or id \n 2.Show all stocks above or below a given price \n 3.Buy or sell a stock \n 4.Exit \n Enter your action  (1 to 4): "
      )
    );
    if (userChoose > 0 && userChoose <= 4) {
      if (userChoose === 1) {
        const identifier = input("Enter identifier: ");
        console.log(searchStock(identifier));
      } else if (userChoose === 2) {
        const price = Number(input("Enter the price: "));
        const above = Number(input("1 is above , 0 is below: "));
        if (above === 0 || above === 1) {
          console.log(filterStocksByPrice(price, above));
        }
      } else if (userChoose === 3) {
        const operation = input("Enter the operation (buy or sell): ");
        const identifier = input("Enter identifier: ");
        OperateOnStock(operation, identifier);
      } else if (userChoose === 4) {
        console.log('Bye Bye');
        active = false
      }
    }
  }
}

userMenu();
console.log(analyzeMarketTrends());


function analyzeMarketTrends() {
    const growths = [] 
    stockMarket.stocks.forEach((stock) => {
        if (stock.previousPrices.length) {
            const growth = stock.currentPrice - stock.previousPrices[0]
            growths.push({name:stock.name,growth:growth})
        }
    })
    const topGrowths = growths.sort((a,b) => b.growth - a.growth).slice(0,3)
    const topDecreasing = growths.sort((a,b) => a.growth - b.growth).slice(0,3)

    const volatiles = []
    stockMarket.stocks.forEach((stock) => {
        if (stock.previousPrices.length) {
            const prices = [...stock.previousPrices,stock.currentPrice]
            const max = Math.max(...prices)
            const min = Math.min(...prices)
            const change = max - min
            volatiles.push({name:stock.name,change:change})
        }
    })

    const mostVolatileStock =  volatiles.sort((a,b) => b.change - a.change)[0]

    // const categoryChanges = {}

    // volatiles.forEach((volatile) => {
    //     if (Object.hasOwn(categoryChanges,volatile.name)) {
    //         categoryChanges[volatile.name].changes.push(volatile.change)
    //     } else {
    //         categoryChanges[volatile.name]
    //         categoryChanges[volatile.name].changes = []
    //     }
    // })
    // console.log(categoryChanges);

    return {
        topIncreasingStocks: topGrowths,
        topDecreasingStocks:topDecreasing,
        mostVolatile:mostVolatileStock
    }
}
