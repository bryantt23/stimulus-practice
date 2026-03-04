import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
    static targets = ["label"]
    connect() {
        console.log("Input controller connected")
        this.labelTarget.style.backgroundColor = 'red'
    }

    update(e) {
        console.log(e.target.value)
        const length = e.target.value.length
        if (length < 3 || length > 10) {
            this.labelTarget.style.backgroundColor = 'red'
            this.labelTarget.innerText = "Incorrect length. Must be 3 to 10 characters"
        }
        else {
            this.labelTarget.style.backgroundColor = 'green'
            this.labelTarget.innerText = "Correct length of 3 to 10 characters"

        }
    }
}
