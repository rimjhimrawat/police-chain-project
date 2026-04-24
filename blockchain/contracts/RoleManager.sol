// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract RoleManager {
    enum Role { None, Citizen, Officer, Admin }

    address public superAdmin;
    mapping(address => Role) public roles;

    event RoleAssigned(address indexed account, Role role, address indexed assignedBy);
    event RoleRevoked(address indexed account, address indexed revokedBy);

    modifier onlySuperAdmin() {
        require(msg.sender == superAdmin, "Only super admin");
        _;
    }

    modifier onlyAdmin() {
        require(
            roles[msg.sender] == Role.Admin || msg.sender == superAdmin,
            "Admin only"
        );
        _;
    }

    constructor() {
        superAdmin = msg.sender;
        roles[msg.sender] = Role.Admin;
    }

    function assignRole(address _account, Role _role) external onlyAdmin {
        require(_role != Role.None, "Use revokeRole instead");
        roles[_account] = _role;
        emit RoleAssigned(_account, _role, msg.sender);
    }

    function revokeRole(address _account) external onlyAdmin {
        require(_account != superAdmin, "Cannot revoke super admin");
        roles[_account] = Role.None;
        emit RoleRevoked(_account, msg.sender);
    }

    function hasRole(address _account, Role _role) external view returns (bool) {
        return roles[_account] == _role;
    }

    function getRole(address _account) external view returns (Role) {
        return roles[_account];
    }

    function transferSuperAdmin(address _newAdmin) external onlySuperAdmin {
        require(_newAdmin != address(0), "Invalid address");
        superAdmin = _newAdmin;
        roles[_newAdmin] = Role.Admin;
    }
}
