const { ethers } = require("ethers");
const myContractABI = require("../artifacts/contracts/MyContract.sol/MyContract.json").abi; // Load only the ABI field from the JSON

const provider = new ethers.JsonRpcProvider('http://127.0.0.1:7545');
const address = '0xe0EBe43323aF9a08ec2df889190462870f647A84'
    
const main = async () => {
    
    const signer = await provider.getSigner(0); // 0 refers to the first account in Ganache
    const myContract = new ethers.Contract(address, myContractABI, signer)

    // Get the current default value
    const currentValue = await myContract.get();
    console.log("Current value:", currentValue);
    
    // Set a new value (requires a transaction)
    const tx = await myContract.set("bar");
    await tx.wait(); // Wait for the transaction to be mined
    console.log("New value set to 'bar'");
    
    // afficher la nouvelle valeur...
    
}

main()
