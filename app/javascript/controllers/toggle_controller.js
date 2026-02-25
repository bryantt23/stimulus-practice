import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="toggle"
export default class extends Controller {
  static targets = ["output1", "output2"]
  connect() {
    this.output1Target.style.visibility = 'visible'
    this.output2Target.style.visibility = 'hidden'
  }

  toggle(e) {
    if (e.target.type === 'checkbox') {
      const backgroundColor =
        e.target.nextElementSibling.style.backgroundColor

      if (backgroundColor === '') {
        e.target.nextElementSibling.style.backgroundColor = 'green'
      }
      else {
        e.target.nextElementSibling.style.backgroundColor = ''
      }
    }
    else {
      const currentVisibility = this.output1Target.style.visibility
      this.output1Target.style.visibility = currentVisibility === 'visible' ? 'hidden' : 'visible'
      this.output2Target.style.visibility = currentVisibility === 'visible' ? 'visible' : 'hidden'
    }
  }
}
