const { ethers } = require("ethers");

// Get your own Infura API key at https://infura.io/register.
const INFURA_ID = '221033145a3149a8b2781fa918a41bbb'
const rpcUrl = `https://mainnet.infura.io/v3/${INFURA_ID}`
const provider = new ethers.JsonRpcProvider(rpcUrl);

// Find one address at https://etherscan.io/tokens
const address = '0xa27CEF8aF2B6575903b676e5644657FAe96F491F'

const main = async () => {
    const balance = await provider.getBalance(address)
    console.log(`\nETH Balance of ${address} --> ${ethers.formatEther(balance)} ETH\n`)
}

main()
