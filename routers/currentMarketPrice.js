import express from "express";
const router = express.Router();
import { portfolioData } from "../constants.js";
import yahooFinance from "yahoo-finance2";

router.get("/cmp", async (req, res) => {
    console.log(
        "entering inside"
    )
    try {
        const updatedPortfolio = await Promise.all(
            portfolioData?.map(async (stock) => {
                const quote = await yahooFinance.quote(stock.symbol);
                console.log(quote, 'quote')
                const cmp = quote.regularMarketPrice;
                const presentValue = cmp * stock.quantity;
                const gainLoss = Math.round((cmp - stock.purchasePrice) * stock.quantity * 100) / 100;
                return { ...stock, cmp, presentValue, gainLoss };
            })
        );
        console.log(updatedPortfolio, "updatedportfolio")
        const sectorTotal = updatedPortfolio.reduce((acc, stock) => {
            if (!acc[stock.sector]) {
                acc[stock.sector] = { presentValue: 0, gainLoss: 0, investment: 0 };
            }
            acc[stock.sector].investment = acc[stock.sector].investment;
            acc[stock.sector].presentValue = Math.round((acc[stock.sector].presentValue + stock.presentValue) * 100) / 100;
            acc[stock.sector].gainLoss = Math.round((acc[stock.sector].gainLoss + stock.gainLoss) * 100) / 100;
            return acc;
        }, {});

        return res.status(200).json({ data: { updatedPortfolio, sectorTotal } });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
});

export default router;
