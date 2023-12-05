const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const chatRoomSchema = new Schema({
    firstParticipantID: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: true
    },
    secondParticipantID: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required:true
    },
    messages: {
        type: [{
            body: {
                type: String
            },
            senderID: {
                type: mongoose.Types.ObjectId,
                ref: 'User'
            }
        }],
        default: []
    }
});

const ChatRoom = mongoose.model('ChatRoom', chatRoomSchema);
module.exports = ChatRoom;