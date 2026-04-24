// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "./RoleManager.sol";

contract CaseRegistry {
    RoleManager public roleManager;

    enum CaseStatus { Filed, UnderInvestigation, Resolved, Closed }

    struct Case {
        uint256 caseId;
        string description;
        string ipfsHash;        // IPFS hash of detailed evidence
        address filedBy;
        address assignedOfficer;
        CaseStatus status;
        uint256 timestamp;
        string evidenceHash;    // Hash of evidence for integrity verification
    }

    uint256 public caseCount;
    mapping(uint256 => Case) public cases;
    mapping(uint256 => string[]) public caseEvidenceHashes; // Multiple evidence per case

    event CaseFiled(uint256 indexed caseId, address indexed filedBy, uint256 timestamp);
    event CaseUpdated(uint256 indexed caseId, CaseStatus status, address indexed updatedBy);
    event EvidenceAdded(uint256 indexed caseId, string evidenceHash, address indexed addedBy);

    modifier onlyAuthorized() {
        require(
            roleManager.hasRole(msg.sender, RoleManager.Role.Officer) ||
            roleManager.hasRole(msg.sender, RoleManager.Role.Admin),
            "Not authorized"
        );
        _;
    }

    modifier onlyAdmin() {
        require(roleManager.hasRole(msg.sender, RoleManager.Role.Admin), "Admin only");
        _;
    }

    constructor(address _roleManager) {
        roleManager = RoleManager(_roleManager);
    }

    function fileCase(
        string memory _description,
        string memory _ipfsHash,
        string memory _evidenceHash
    ) external returns (uint256) {
        caseCount++;
        cases[caseCount] = Case({
            caseId: caseCount,
            description: _description,
            ipfsHash: _ipfsHash,
            filedBy: msg.sender,
            assignedOfficer: address(0),
            status: CaseStatus.Filed,
            evidenceHash: _evidenceHash,
            timestamp: block.timestamp
        });

        emit CaseFiled(caseCount, msg.sender, block.timestamp);
        return caseCount;
    }

    function updateCaseStatus(uint256 _caseId, CaseStatus _status) external onlyAuthorized {
        require(_caseId > 0 && _caseId <= caseCount, "Invalid case ID");
        cases[_caseId].status = _status;
        emit CaseUpdated(_caseId, _status, msg.sender);
    }

    function assignOfficer(uint256 _caseId, address _officer) external onlyAdmin {
        require(_caseId > 0 && _caseId <= caseCount, "Invalid case ID");
        require(roleManager.hasRole(_officer, RoleManager.Role.Officer), "Not an officer");
        cases[_caseId].assignedOfficer = _officer;
    }

    function addEvidence(uint256 _caseId, string memory _evidenceHash) external onlyAuthorized {
        require(_caseId > 0 && _caseId <= caseCount, "Invalid case ID");
        caseEvidenceHashes[_caseId].push(_evidenceHash);
        emit EvidenceAdded(_caseId, _evidenceHash, msg.sender);
    }

    function getCase(uint256 _caseId) external view returns (Case memory) {
        require(_caseId > 0 && _caseId <= caseCount, "Invalid case ID");
        return cases[_caseId];
    }

    function getCaseEvidence(uint256 _caseId) external view returns (string[] memory) {
        return caseEvidenceHashes[_caseId];
    }
}
