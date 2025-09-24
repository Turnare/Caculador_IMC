function calcularIMC(){
    //entrada de dados
    let pesoPessoa = document.getElementById("pesoPessoa").value;
    let alturaPessoa = document.getElementById("alturaPessoa").value;
    
    var peso = "a";
    //processamento de dados
    // formula: IMC = peso / (altura x altura)
    let calculoImc =Number(pesoPessoa)/ (Number(alturaPessoa) * Number(alturaPessoa));
    
    
    console.log(calculoImc);
    
    if( calculoImc <= 18.4)
    {
        peso = "magreza";
    }
    else if(calculoImc <=24.9 )
    {
        peso = "Normal";
    }
    else if(calculoImc <=29.9 )
    {
        peso = "sobre peso ";
    }
    else if(calculoImc <= 39.9 )
    {
        peso = "Obesidade";
    }
    else
    {
        peso = "Obesidade grave";
    }
    //saida de dados

    document.getElementById("calculoImc").textContent ="Resultado do calculo IMC: "+ calculoImc.toFixed(2);
    document.getElementById("resultadoPeso").textContent = "Classificaçāo: "+ peso;

}