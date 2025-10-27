import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  static DEFAULT_DELIMITERS = ",";
  static ERROR_MESSAGES = {
    CAR_NAME_LENGTH: "[ERROR] 자동차 이름을 5자 이하로 만들어주세요.",
    CAR_NAME_INVALID: "[ERROR] 자동차 이름이 유효하지 않습니다.",
    CAR_NAME_DUPLICATION: "[ERROR] 자동차 이름에 중복된 이름이 있습니다.",
    TRY_COUNT_INVALID:
      "[ERROR] 시도할 횟수가 유효하지 않습니다.(음수, 문자열, 빈문자열,실수)",
  };

  async run() {
    try {
      const input = await this.getUserInput();
      const tryCount = await this.getUserTryCount();
      const processRace = await this.getProcessRace(tryCount, input);
      const winner = this.getWinner(processRace, input);
      this.printResult(winner);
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

  async getUserTryCount() {
    const userInput = await MissionUtils.Console.readLineAsync(
      "시도할 횟수는 몇 회인가요?\n"
    );

    const trimmedInput = userInput.trim();
    const num = Number(trimmedInput);

    // 숫자인지 양수인지 정수인지 검증
    if (isNaN(num) || num < 0 || !Number.isInteger(num)) {
      throw new Error(App.ERROR_MESSAGES.TRY_COUNT_INVALID);
    }
    return num;
  }

  async getProcessRace(tryCount, input) {
    MissionUtils.Console.print("\n실행 결과");
    const positions = Array(input.length).fill(0);

    for (let i = 0; i < tryCount; i++) {
      for (let j = 0; j < input.length; j++) {
        const name = input[j];
        const randomNum = MissionUtils.Random.pickNumberInRange(0, 9);
        if (randomNum > 3) {
          positions[j] += 1;
        }
        MissionUtils.Console.print(`${name} : ${"-".repeat(positions[j])}`);
      }
      MissionUtils.Console.print("");
    }
    return positions;
  }

  getWinner(processRace, input) {
    const max = Math.max(...processRace);
    const winner = [];
    for (let i = 0; i < processRace.length; i++) {
      if (max === processRace[i]) {
        winner.push(input[i]);
      }
    }
    return winner;
  }

  printResult(result) {
    MissionUtils.Console.print(`최종 우승자 : ${result.join(", ")}`);
  }

  printError(error) {
    MissionUtils.Console.print(error.message);
  }
}

export default App;
