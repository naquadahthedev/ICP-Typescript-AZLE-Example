import { IDL, query, update } from 'azle';

export default class {
    message: string = 'Hello world!';
    validateTokenMessage: string = "Solana-BSC"

    @query([], IDL.Text)
    getMessage(): string {
        return this.message;
    }

    @update([IDL.Text])
    setMessage(message: string): void {
        if (message.includes('w')) {
            console.log(`Message status: ${this.message}`)
        }
        this.message = message;
    }

    @query([], IDL.Text)
    validateMessage(): string {
        if (this.validateTokenMessage.startsWith("S")) {
            return `Status: ${this.validateTokenMessage} is greate`
        }
        return this.validateTokenMessage
    }
}

