const User = require('../models/User');

exports.getMyProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select('-password').populate('friends','name avatar');
  res.json(user);
};

exports.updateMyProfile = async (req, res) => {
  const { name, bio, avatar } = req.body;
  const updated = await User.findByIdAndUpdate(req.user.id, { name, bio, avatar }, { new: true }).select('-password');
  res.json(updated);
};

exports.getUserById = async (req,res) => {
  const user = await User.findById(req.params.id).select('-password').populate('friends','name avatar');
  if(!user) return res.status(404).json({ msg: 'User not found' });
  res.json(user);
};

exports.addFriend = async (req,res) => {
  const { id } = req.params; // friend id
  if (req.user.id === id) return res.status(400).json({ msg: 'Cannot friend yourself' });
  const me = await User.findById(req.user.id);
  const other = await User.findById(id);
  if(!other) return res.status(404).json({ msg: 'User not found' });
  if(!me.friends.includes(id)) {
    me.friends.push(id);
    await me.save();
  }
  if(!other.friends.includes(req.user.id)) {
    other.friends.push(req.user.id);
    await other.save();
  }
  res.json({ msg: 'Friends updated' });
};

exports.getFriends = async (req,res) => {
  const user = await User.findById(req.user.id).populate('friends','name avatar');
  res.json(user.friends || []);
};
