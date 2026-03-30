// Write your code here
import './index.css'

const LanguageFilterItem = props => {
  const {data, k, func} = props
  const {language, id} = data
  const h = k ? 'active' : 'non'
  const change = () => {
    func(id)
  }
  return (
    <li className="li">
      <button className={`h2 ${h}`} onClick={change}>
        {language}
      </button>
    </li>
  )
}
export default LanguageFilterItem
