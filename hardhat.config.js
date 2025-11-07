require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  networks: {
    localhost: {},
    ganache: {
      url: "http://127.0.0.1:7545",
      // chainId: 1337,
      accounts: [
        `f000b5e89d6d584e6c47e137d9fd86f1c8ed0cdb3ebd308add9ca54550bf2e0b`,
      ],
    },
  },
};

