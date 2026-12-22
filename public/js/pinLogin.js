export default class SigninTokenFunctionality {
  constructor() {
    // Get pin container
    this.pinContainer = document.querySelector('#pin-input');

    this.pinValueContainer = document.querySelector('#pin-value');

    this.submitButton = document.querySelector('#submit');

    this.firstInput = this.pinContainer.querySelector('input');

    this.inputs = this.pinContainer.querySelectorAll('input:not(#pin-value)');

    this.updateValue = inputs => {
      this.pinValueContainer.value = Array.from(inputs).reduce(
        (acc, curInput) => acc.concat(curInput.value ? curInput.value : '*'),
        ''
      );
    };

    this.isValidInput = inputValue => {
      return Number(inputValue) === 0 && inputValue !== '0' ? false : true;
    };

    this.setInputValue = (inputElement, inputValue) => {
      inputElement.value = inputValue;
    };

    this.resetInput = inputElement => {
      this.setInputValue(inputElement, '');
    };

    this.focusNext = (inputs, curIndex) => {
      const nextElement =
        curIndex < inputs.length - 1 ? inputs[curIndex + 1] : inputs[curIndex];

      nextElement.focus();
      nextElement.select();
    };

    this.focusPrev = (inputs, curIndex) => {
      const prevElement = curIndex > 0 ? inputs[curIndex - 1] : inputs[curIndex];

      prevElement.focus();
      prevElement.select();
    };

    this.focusIndex = (inputs, index) => {
      const element =
        index < inputs.length - 1 ? inputs[index] : inputs[inputs.length - 1];

      element.focus();
      element.select();
    };

    this.handleValidMultiInput = (inputElement, inputValue, curIndex, inputs) => {
      const inputLength = inputValue.length;
      const numInputs = inputs.length;

      const endIndex = Math.min(curIndex + inputLength - 1, numInputs - 1);
      const inputsToChange = Array.from(inputs).slice(curIndex, endIndex + 1);

      inputsToChange.forEach((input, index) =>
        this.setInputValue(input, inputValue[index])
      );
      this.focusIndex(inputs, endIndex);
    };

    this.handleInput = (inputElement, inputValue, curIndex, inputs) => {
      if (!this.isValidInput(inputValue))
        return this.handleInvalidInput(inputElement);

      if (inputValue.length === 1) {
        this.handleValidSingleInput(inputElement, inputValue, curIndex, inputs);
      } else
        this.handleValidMultiInput(inputElement, inputValue, curIndex, inputs);
    };

    this.handleValidSingleInput = (inputElement, inputValue, curIndex, inputs) => {
      this.setInputValue(inputElement, inputValue.slice(-1));
      this.focusNext(inputs, curIndex);
    };

    this.handleInvalidInput = inputElement => {
      this.resetInput(inputElement);
    };

    this.handleKeyDown = (e, key, inputElement, curIndex, inputs) => {
      if (key === 'Delete') {
        this.resetInput(inputElement);
        this.focusPrev(inputs, curIndex);
      }
      if (key === 'ArrowLeft') {
        e.preventDefault();
        this.focusPrev(inputs, curIndex);
      }
      if (key === 'ArrowRight') {
        e.preventDefault();
        this.focusNext(inputs, curIndex);
      }
    };

    this.handleKeyUp = (event, key, inputElement, curIndex, inputs) => {
      if (key === 'Backspace') this.focusPrev(inputs, curIndex);
    };

    // Focus first input
    this.firstInput.focus();

    this.inputs.forEach((input, index) => {
      input.addEventListener('input', e => {
        this.handleInput(input, e.target.value, index, this.inputs);
      });

      input.addEventListener('keydown', e =>
        this.handleKeyDown(e, e.key, input, index, this.inputs)
      );

      input.addEventListener('keyup', e =>
        this.handleKeyUp(e, e.key, input, index, this.inputs)
      );

      input.addEventListener('focus', e => e.target.select());
    });
  }

  getValue() {
    this.updateValue(this.inputs);
    return this.pinValueContainer.value;
  }

}
