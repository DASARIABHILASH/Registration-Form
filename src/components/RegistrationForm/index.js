// Write your JS code here
import {Component} from 'react'
import './index.css'

class RegistrationForm extends Component {
  state = {first: '', last: '', ischecking: false, isf: false, isl: false}

  first = event => {
    this.setState({first: event.target.value})
  }

  blurfirst = () => {
    const isValidFirstName = this.firstn()
    this.setState({isf: !isValidFirstName})
  }

  firstname = () => {
    const {first} = this.state
    return (
      <>
        <label htmlFor="first" className="label">
          FIRST NAME
        </label>
        <input
          type="text"
          className="firstinput"
          id="first"
          placeholder="First Name"
          value={first}
          onChange={this.first}
          onBlur={this.blurfirst}
        />
      </>
    )
  }

  last = event => {
    this.setState({last: event.target.value})
  }

  blurlast = () => {
    const isValidlastName = this.lastn()
    this.setState({isl: !isValidlastName})
  }

  lastname = () => {
    const {last} = this.state
    return (
      <>
        <label htmlFor="last" className="label">
          LAST NAME
        </label>
        <input
          type="text"
          className="lastinput"
          id="last"
          placeholder="Last Name"
          value={last}
          onChange={this.last}
          onBlur={this.blurlast}
        />
      </>
    )
  }

  firstn = () => {
    const {first} = this.state
    const k = first !== ''
    return k
  }

  lastn = () => {
    const {last} = this.state
    const y = last !== ''
    return y
  }

  onSubmit = event => {
    const {isl, isf, ischecking} = this.state
    event.preventDefault()
    const fi = this.firstn()
    const la = this.lastn()
    if (fi && la) {
      this.setState({ischecking: true})
    } else {
      this.setState({
        ischecking: false,
        isf: !fi,
        isl: !la,
      })
    }
  }

  RegistrationForm = () => {
    const {isl, isf} = this.state
    return (
      <form className="form1" onSubmit={this.onSubmit}>
        {this.firstname()}
        {isf && <p className="p">Required</p>}
        {this.lastname()}
        {isl && <p className="p">Required</p>}
        <button className="btn" type="submit">
          Submit
        </button>
      </form>
    )
  }

  button = () => {
    this.setState(prev => ({
      ischecking: !prev.ischecking,
      first: '',
      last: '',
    }))
  }

  Onsuccesscase = () => (
    <div className="form2">
      <img
        src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
        alt="success"
        className="success"
      />
      <p className="p1">Submitted Successfully</p>
      <button className="btn2" onClick={this.button}>
        Submit Another Response
      </button>
    </div>
  )

  render() {
    const {ischecking} = this.state
    return (
      <div className="div1">
        <h1 className="h1">Registration</h1>
        {ischecking ? this.Onsuccesscase() : this.RegistrationForm()}
      </div>
    )
  }
}
export default RegistrationForm
