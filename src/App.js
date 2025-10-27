import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  static DEFAULT_DELIMITERS = ",";
  static ERROR_MESSAGES = {
    CAR_NAME_LENGTH: "[ERROR] 자동차 이름을 5자 이하로 만들어주세요.",
    CAR_NAME_INVALID: "[ERROR] 자동차 이름이 유효하지 않습니다.",
    CAR_NAME_DUPLICATION: "[ERROR] 자동차 이름에 중복된 이름이 있습니다.",
  };

  async run() {
    try {
      const input = await this.getUserInput();
      MissionUtils.Console.print(input.join());
    } catch (error) {
      this.printError(error);
      throw error;
    }
  }

  async getUserInput() {
    const carNameArr = [];
    const userInput = await MissionUtils.Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );
    if (userInput === "") {
      throw new Error(App.ERROR_MESSAGES.CAR_NAME_INVALID);
    }

    if (userInput.includes(App.DEFAULT_DELIMITERS)) {
      for (const car of userInput.split(App.DEFAULT_DELIMITERS)) {
        const trimmedCar = car.trim();
        if (trimmedCar === "") {
          throw new Error(App.ERROR_MESSAGES.CAR_NAME_INVALID);
        }

        if (trimmedCar.length > 6) {
          throw new Error(App.ERROR_MESSAGES.CAR_NAME_LENGTH);
        }

        if (carNameArr.includes(trimmedCar)) {
          throw new Error(App.ERROR_MESSAGES.CAR_NAME_DUPLICATION);
        }
        carNameArr.push(trimmedCar);
      }
    }
    return carNameArr;
  }

  printResult(result) {
    MissionUtils.Console.print(`결과 : ${result}`);
  }

  printError(error) {
    MissionUtils.Console.print(error.message);
  }
}

export default App;
