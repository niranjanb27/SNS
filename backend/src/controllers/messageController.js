const Message = require('../models/Message');

exports.sendMessage = async (req,res) => {
  const { to, text } = req.body;
  if(!to || !text) return res.status(400).json({ msg: 'Missing fields' });
  const message = await Message.create({ from: req.user.id, to, text });
  res.json(message);
};

exports.getConversation = async (req,res) => {
  const otherId = req.params.userId;
  const messages = await Message.find({
    $or: [
      { from: req.user.id, to: otherId },
      { from: otherId, to: req.user.id }
    ]
  }).sort({ createdAt: 1 });
  res.json(messages);
};
