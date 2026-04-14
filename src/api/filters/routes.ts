import express from "express";
import prisma from "../../utils/prisma";

const router = express.Router();

router.get("/filters", async (_req, res) => {
  const attributes = await prisma.cardAttribute.findMany({
    select: { name: true },
  });

  const colors = await prisma.cardColors.findMany({
    select: { name: true },
  });

  const types = await prisma.cardType.findMany({
    select: { name: true },
  });

  const attributesNames = attributes.map((a) => a.name);
  const colorsNames = colors.map((c) => c.name);
  const typesNames = types.map((t) => t.name);

  res.json({
    attributes: attributesNames,
    colors: colorsNames,
    types: typesNames,
  });
});

export default router;
