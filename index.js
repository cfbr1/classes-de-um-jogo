let type = ["guerreiro", "mago", "monge", "ninja"]

class Hero {
    constructor(name, age, type){
        this.name = name
        this.age = age
        this.type = type
    }

    atacar(){
        let attack = ""

        if(this.type === "guerreiro"){
            attack = "espada"
        } else if(this.type === "mago"){
            attack = "magia"
        } else if(this.type === "monge"){
            attack = "artes marciais"
        } else if(this.type === "ninja"){
            attack = "shuriken"
        }

        return `o ${this.type} ${this.name} de ${this.age} anos, atacou usando ${attack}`
    }
}

let jogador = new Hero("Jorge", 30, type[0])
console.log(jogador.atacar())

let jogador1 = new Hero("Amanda", 32, type[3])
console.log(jogador1.atacar())