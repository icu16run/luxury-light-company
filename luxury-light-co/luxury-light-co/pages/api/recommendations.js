import { getRecommendations } from '@/lib/recommendations';

export default async function handler(req, res) {
	const { itemID } = req.query;
	const recs = await getRecommendations(itemID);
	res.status(200).json(recs);
}
