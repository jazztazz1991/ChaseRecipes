import apple from '../assets/cover-food/apple.svg'
import banana from '../assets/cover-food/banana.svg'
import burger from '../assets/cover-food/burger.svg'
import hotDog from '../assets/cover-food/hot-dog.svg'
import jam from '../assets/cover-food/jam.svg'
import mustard from '../assets/cover-food/mustard.svg'
import pie from '../assets/cover-food/pie.svg'
import relish from '../assets/cover-food/relish.svg'
import tomato from '../assets/cover-food/tomato.svg'
import watermelon from '../assets/cover-food/watermelon.svg'

// Same order as the food parading around the printed binder cover.
const FOOD_BY_SIDE = {
  left: [relish, banana, burger, apple, apple, hotDog, hotDog, hotDog],
  bottom: [mustard, pie, tomato, watermelon, jam],
}

// Purely decorative, so it's hidden from screen readers.
export default function CoverFood({ side }) {
  return (
    <div className={`cover-food cover-food-${side}`} aria-hidden="true">
      {FOOD_BY_SIDE[side].map((src, index) => (
        <img key={index} src={src} alt="" />
      ))}
    </div>
  )
}
