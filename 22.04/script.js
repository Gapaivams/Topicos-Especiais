fetch("https://viacep.com.br/ws/01001000/json/")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.log("falha na requisição: ", error))
  .finally(() => console.log("requisição concluida"));
