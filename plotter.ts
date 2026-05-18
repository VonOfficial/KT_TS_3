type Point = number;
type Distance = number;
type Angle = number;

type Position = {
  x: Point;
  y: Point;
};

type LineColor = 'Black' | 'Red' | 'Green';
type CarriageState = 'Up' | 'Down';

interface Logger {
  log(message: string): void;
}

class LogToConsole implements Logger {
  log(message: string): void {
    console.log(message);
  }
}

type LoggerConstructor = new () => Logger;

class Plotter {
  private position: Position = { x: 0, y: 0 };
  private angle: Angle = 0;
  private color: LineColor = 'Black';
  private carriageState: CarriageState = 'Up';
  private logger: Logger;

  private colorNames: Record<LineColor, string> = {
    Black: 'чёрный',
    Red: 'красный',
    Green: 'зелёный',
  };

  constructor(logger: Logger | LoggerConstructor) {
    if (typeof logger === 'function') {
      this.logger = new logger();
    } else {
      this.logger = logger;
    }
  }

  setPosition(position: Position): void {
    this.position = position;
    this.logger.log(`Устанавливаем позицию каретки в (${position.x}, ${position.y}).`);
  }

  setColor(color: LineColor): void {
    this.color = color;
    this.logger.log(`Устанавливаем ${this.colorNames[color]} цвет линии.`);
  }

  carriageUp(): void {
    this.carriageState = 'Up';
    this.logger.log('Поднимаем каретку');
  }

  carriageDown(): void {
    this.carriageState = 'Down';
    this.logger.log('Опускаем каретку');
  }

  move(distance: Distance): void {
    const newPosition = this.calcNewPosition(distance);

    if (this.carriageState === 'Down') {
      this.drawLine(this.position, newPosition);
    } else {
      this.logger.log(
        `Передвигаем на ${distance} от точки (${this.position.x}, ${this.position.y})`
      );
    }

    this.position = newPosition;
  }

  turn(angle: Angle): void {
    this.angle = (this.angle + angle) % 360;

    if (this.angle < 0) {
      this.angle += 360;
    }

    this.logger.log(`Поворачиваем на ${angle} градусов`);
  }

  private calcNewPosition(distance: Distance): Position {
    const angleInRadians = this.angle * (Math.PI / 180);

    const x = this.position.x + distance * Math.cos(angleInRadians);
    const y = this.position.y + distance * Math.sin(angleInRadians);

    return {
      x: Math.round(x),
      y: Math.round(y),
    };
  }

  private drawLine(from: Position, to: Position): void {
    this.logger.log(
      `...Чертим линию из (${from.x}, ${from.y}) в (${to.x}, ${to.y}) используя ${this.colorNames[this.color]} цвет.`
    );
  }
}

function drawTriangle(plt: Plotter, size: Distance): void {
  plt.setColor('Green');

  for (let i = 0; i < 3; ++i) {
    plt.carriageDown();
    plt.move(size);
    plt.carriageUp();
    plt.turn(120.0);
  }
}

const plotter = new Plotter(LogToConsole);

drawTriangle(plotter, 100.0);

//npx ts-node --compiler-options "{\"module\":\"CommonJS\"}" plotter.ts