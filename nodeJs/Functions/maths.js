require('module')

function addition(a,b){
    let add = a+b;
    return add;
}

function subtraction(a,b){
    if(a<b){
        return 'a value must be greater than b';
    }
    return a-b;
}

function multiple(a,b){
    return a*b;
}
function division(a,b){
    if(b===0 || b<0){
        return 'Value b should not be 0';
    }
    return a/b;
}

module.exports = {addition,subtraction,multiple,division};
