import express from "express";
import Link from "../models/Link";

const linksRouter = express.Router();

linksRouter.get("/:shortUrl", async (req, res) => {
  const shortUrl = req.params.shortUrl;
  if (!shortUrl) {
    return res.status(400).send({error: "Need a shortUrl"});
  }

  try {
    const link = await Link.findOne({shortUrl: shortUrl});

    if(!link) {
      return res.status(404).send({error: "Link not found"});
    }


    res.status(301).redirect(link.originalUrl);
  } catch (err) {
    res.sendStatus(500);
  }
});

linksRouter.post("/", async (req, res) => {
  const {URL} = req.body;

  if (!URL) {
    return res.status(400).send({error: "URL is required"});
  }

  const getRandomLetters = () => {
    const letters = 'abcdefghijklmnopqrstuvwxyz';
    const randomNumFromSixToSeven = Math.round(Math.random() + 6);
    let randomLetters = '';

    for (let i = 0; i < randomNumFromSixToSeven; i++) {
      randomLetters += Math.random() < 0.5
        ? letters[Math.floor(Math.random() * letters.length)]
        : letters[Math.floor(Math.random() * letters.length)]?.toUpperCase();
    }

    return randomLetters;
  }

  try {
    while (true) {
      let shortUrl = getRandomLetters();
      const isShortUrlUniq = await Link.findOne({shortUrl: shortUrl});
      if (isShortUrlUniq) {
        shortUrl = getRandomLetters();
      } else {
        const link = new Link({
          originalUrl: URL,
          shortUrl
        });

        await link.save();
        res.send(link);
        break;
      }
    }


  } catch (err) {
    res.sendStatus(500);
  }
})


export default linksRouter;