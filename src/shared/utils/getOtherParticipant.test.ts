import { getOtherParticipant } from './getOtherParticipant'
import type { Conversation } from '../../types/conversation'

const conversation: Conversation = {
  id: 1,
  senderId: 1,
  senderNickname: 'Thibaut',
  recipientId: 2,
  recipientNickname: 'Jeremie',
  lastMessageTimestamp: 1625637849,
}

describe('getOtherParticipant', () => {
  it('returns the recipient when the logged user is the sender', () => {
    expect(getOtherParticipant(conversation, 1)).toEqual({ id: 2, nickname: 'Jeremie' })
  })

  it('returns the sender when the logged user is the recipient', () => {
    expect(getOtherParticipant(conversation, 2)).toEqual({ id: 1, nickname: 'Thibaut' })
  })
})