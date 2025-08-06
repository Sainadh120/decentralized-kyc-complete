pragma solidity ^0.5.16;

contract KYC {

    address public kycadmin;
    
    constructor() public {
        kycadmin = msg.sender;
    }
    
    modifier onlyadmin(){
        require(msg.sender==kycadmin);
        _;
    }

    struct Bank {
        string name;
        uint256 kycCount;
        address Address;
        bool isAllowedToAddCustomer;
        bool kycPrivilege;
    }

    struct Customer {
        string name;
        string data;
        address validatedBank;
        bool kycStatus;
    }

    // Mappings need to be public to be read by the DApp
    mapping(address => Bank) public banks;
    mapping(string => Customer) public customersInfo;
    
    function addNewBank(string memory bankName,address add) public onlyadmin {
        require(!areBothStringSame(banks[add].name,bankName), "A Bank already exists with same name");
        banks[add] = Bank(bankName,0,add,true,true);
    }

    function blockBankFromKYC(address add) public onlyadmin returns(int) {
        require(banks[add].Address != address(0), "Bank not found");
        banks[add].kycPrivilege = false;
        return 1;
    }
    
    function allowBankFromKYC(address add) public onlyadmin returns(int) {
        require(banks[add].Address != address(0), "Bank not found");
        banks[add].kycPrivilege = true;
        return 1;
    }

    function blockBankFromAddingNewCustomers(address add) public onlyadmin returns(int){
        require(banks[add].Address != address(0), "Bank not found");
        require(banks[add].isAllowedToAddCustomer, "Requested Bank is already blocked to add new customers");
        banks[add].isAllowedToAddCustomer = false;
        return 1;
    }
    
    function allowBankFromAddingNewCustomers(address add) public onlyadmin returns(int){
        require(banks[add].Address != address(0), "Bank not found");
        require(!banks[add].isAllowedToAddCustomer, "Requested Bank is already allowed to add new customers");
        banks[add].isAllowedToAddCustomer = true;
        return 1;
    }
    
    function addNewCustomerToBank(string memory custName,string memory custData) public {
        require(banks[msg.sender].isAllowedToAddCustomer, "Requested Bank is blocked to add new customers");
        require(customersInfo[custName].validatedBank == address(0), "Requested Customer already exists");

        customersInfo[custName] = Customer(custName, custData,msg.sender,false);
    }

    function viewCustomerData(string memory custName) public view returns(string memory,bool){
        require(customersInfo[custName].validatedBank != address(0), "Requested Customer not found");
        return (customersInfo[custName].data,customersInfo[custName].kycStatus);
    }

    function addNewCustomerRequestForKYC(string memory custName) public returns(int){
        require(banks[msg.sender].kycPrivilege, "Requested Bank doesn't have KYC Privilege");
        customersInfo[custName].kycStatus= true;
        banks[msg.sender].kycCount++;

        return 1;
    }

    function getCustomerKycStatus(string memory custName) public view returns(bool){
        require(customersInfo[custName].validatedBank != address(0), "Requested Customer not found");
        return (customersInfo[custName].kycStatus);
    }

    function areBothStringSame(string memory a, string memory b) private pure returns (bool) {
        if(bytes(a).length != bytes(b).length) {
            return false;
        } else {
            return keccak256(bytes(a)) == keccak256(bytes(b));
        }
    }
}
