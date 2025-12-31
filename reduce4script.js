// skleyte vse elementi massiva strok v odnu stroku

const connect = ['toyota', 'bmu', 'chevrolet', 'opel', 'mercedes-benz'];
const ano = ['w', 'e'];

const resultconnect = connect.reduce((resultconnect, connect) => {
    return ano + connect;

}, 0)

console.log(resultconnect);