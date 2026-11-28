import { getCollections } from "../models/collections.js";
import dayjs from "dayjs";

export const getDeliveryOptions = async (req, res) => {
  const { deliveryOptions } = getCollections();
  try {
    const deliveryOptionsData = await deliveryOptions
      .find()
      .sort({ _id: 1 })
      .toArray();
    const deliveryOptionExtra = deliveryOptionsData.map((delivery) => ({
      ...delivery,
      estimatedDate: dayjs().add(delivery.days, "day").format("dddd, MMMM D"),
    }));
    res.json(deliveryOptionExtra);
  } catch {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch delivery options" });
  }
}

