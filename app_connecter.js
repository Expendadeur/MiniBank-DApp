let provider;
let signer;
let contract;

const contractAddress = "0x9795a4b755f3465C0f5848176Fad4a4776585E44";

const abi = [
    {
        "inputs": [],
        "name": "deposit",
        "outputs": [],
        "stateMutability": "payable",
        "type": "function"
    },
    {
        "anonymous": false,
        "inputs": [
            { "indexed": true,  "internalType": "address", "name": "user",      "type": "address" },
            { "indexed": false, "internalType": "uint256", "name": "amount",    "type": "uint256" },
            { "indexed": false, "internalType": "uint256", "name": "timestamp", "type": "uint256" }
        ],
        "name": "Deposit",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            { "indexed": true,  "internalType": "address", "name": "from",      "type": "address" },
            { "indexed": true,  "internalType": "address", "name": "to",        "type": "address" },
            { "indexed": false, "internalType": "uint256", "name": "amount",    "type": "uint256" },
            { "indexed": false, "internalType": "uint256", "name": "timestamp", "type": "uint256" }
        ],
        "name": "Transfer",
        "type": "event"
    },
    {
        "inputs": [
            { "internalType": "address", "name": "to",     "type": "address" },
            { "internalType": "uint256", "name": "amount", "type": "uint256" }
        ],
        "name": "transferTo",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "uint256", "name": "amount", "type": "uint256" }
        ],
        "name": "withdraw",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "anonymous": false,
        "inputs": [
            { "indexed": true,  "internalType": "address", "name": "user",      "type": "address" },
            { "indexed": false, "internalType": "uint256", "name": "amount",    "type": "uint256" },
            { "indexed": false, "internalType": "uint256", "name": "timestamp", "type": "uint256" }
        ],
        "name": "Withdraw",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "getBalance",
        "outputs": [
            { "internalType": "uint256", "name": "", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];

async function connectWallet() {

    provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = await provider.getSigner();

    contract = new ethers.Contract(contractAddress, abi, signer);

    const code = await provider.getCode(contractAddress);
    if (!code || code === "0x" || code === "0x0") {
        console.error("No contract code found at address on the connected network", contractAddress);
        alert("No contract found at the configured address on the current network. Check the address and network.");
        return;
    }

    updateBalance();
    loadHistory();
}

async function updateBalance() {
    try {
        const balance = await contract.getBalance();
        document.getElementById("balance").innerText = ethers.formatEther(balance);
    } catch (err) {
        console.error("Failed to read balance:", err);
        document.getElementById("balance").innerText = "--";
    }
}

async function deposit() {
    const amount = document.getElementById("depositAmount").value;
    const tx = await contract.deposit({
        value: ethers.parseEther(amount)
    });
    await tx.wait();
    updateBalance();
    loadHistory();
}

async function withdraw() {
    const amount = document.getElementById("withdrawAmount").value;
    const tx = await contract.withdraw(
        ethers.parseEther(amount)
    );
    await tx.wait();
    updateBalance();
    loadHistory();
}

async function transfer() {
    const address = document.getElementById("transferAddress").value;
    const amount = document.getElementById("transferAmount").value;

    const tx = await contract.transferTo(
        address,
        ethers.parseEther(amount)
    );
    await tx.wait();
    updateBalance();
    loadHistory();
}

async function loadHistory() {

    const historyDiv = document.getElementById("history");
    historyDiv.innerHTML = "";

    const depositFilter = contract.filters.Deposit();
    const withdrawFilter = contract.filters.Withdraw();
    const transferFilter = contract.filters.Transfer();

    const deposits = await contract.queryFilter(depositFilter);
    const withdraws = await contract.queryFilter(withdrawFilter);
    const transfers = await contract.queryFilter(transferFilter);

    const allEvents = [...deposits, ...withdraws, ...transfers];

    allEvents.sort((a,b) => b.args.timestamp - a.args.timestamp);

    allEvents.forEach(event => {

        let text = "";

        if(event.eventName === "Deposit") {
            text = `Deposit: ${ethers.formatEther(event.args.amount)} ETH`;
        }

        if(event.eventName === "Withdraw") {
            text = `Withdraw: ${ethers.formatEther(event.args.amount)} ETH`;
        }

        if(event.eventName === "Transfer") {
            text = `Transfer: ${ethers.formatEther(event.args.amount)} ETH`;
        }

        const div = document.createElement("div");
        div.className = "tx";
        div.innerText = text;

        historyDiv.appendChild(div);
    });
}