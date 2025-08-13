const express = require('express');
const router = express.Router();
const redis = require('../redis')
const { getAsync } = redis;

const configs = require('../util/config')

let visits = 0

/* GET index data. */
router.get('/', async (req, res) => {
  visits++

  res.send({
    ...configs,
    visits
  });
});

router.get('/statistics', async (_, res) => {
  let cachedTodo = Number(await getAsync(`added_todos`));
  if (!cachedTodo) {
    cachedTodo = 0;
  }
  res.send({ added_todos: cachedTodo });
})

module.exports = router;
