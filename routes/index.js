const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
	res.render('index', {
		pageTitle: 'Diet House | Sağlıklı Yemek Aboneliği',
		packages: [],
	});
});

module.exports = router;
