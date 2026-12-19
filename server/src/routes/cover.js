import { Router } from 'express'
import { Cover } from '../models/Cover.js'

const ONE_DAY_SECONDS = 24 * 60 * 60

export const coverRouter = Router()

coverRouter.get('/', async (req, res) => {
  const cover = await Cover.findOne().select('-photo.data').lean()
  if (!cover) {
    return res.status(404).json({ error: 'No cover has been set' })
  }
  const { title, dedication, recipient, captionLines, welcome, photo } = cover
  res.json({ title, dedication, recipient, captionLines, welcome, hasPhoto: Boolean(photo?.contentType) })
})

coverRouter.get('/photo', async (req, res) => {
  const cover = await Cover.findOne().select('photo')
  if (!cover?.photo?.data) {
    return res.status(404).json({ error: 'No cover photo has been set' })
  }
  // The photo rarely changes, so browsers can skip re-downloading it on every visit.
  res.set('Cache-Control', `public, max-age=${ONE_DAY_SECONDS}`)
  res.type(cover.photo.contentType).send(cover.photo.data)
})
