// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "./RoleManager.sol";

contract EvidenceHashStore {
    RoleManager public roleManager;

    struct Evidence {
        uint256 caseId;
        string evidenceHash;    // SHA-256 hash of the evidence file
        string ipfsHash;        // IPFS CID for decentralized storage
        address submittedBy;
        uint256 timestamp;
        bool verified;
    }

    uint256 public evidenceCount;
    mapping(uint256 => Evidence) public evidences;
    mapping(uint256 => uint256[]) public caseEvidences; // caseId => evidenceIds
    mapping(string => bool) public hashExists;           // Prevent duplicate evidence

    event EvidenceStored(
        uint256 indexed evidenceId,
        uint256 indexed caseId,
        string evidenceHash,
        address indexed submittedBy,
        uint256 timestamp
    );
    event EvidenceVerified(uint256 indexed evidenceId, address indexed verifiedBy);

    modifier onlyAuthorized() {
        require(
            roleManager.hasRole(msg.sender, RoleManager.Role.Officer) ||
            roleManager.hasRole(msg.sender, RoleManager.Role.Admin),
            "Not authorized"
        );
        _;
    }

    constructor(address _roleManager) {
        roleManager = RoleManager(_roleManager);
    }

    function storeEvidence(
        uint256 _caseId,
        string memory _evidenceHash,
        string memory _ipfsHash
    ) external onlyAuthorized returns (uint256) {
        require(!hashExists[_evidenceHash], "Evidence already stored");

        evidenceCount++;
        evidences[evidenceCount] = Evidence({
            caseId: _caseId,
            evidenceHash: _evidenceHash,
            ipfsHash: _ipfsHash,
            submittedBy: msg.sender,
            timestamp: block.timestamp,
            verified: false
        });

        caseEvidences[_caseId].push(evidenceCount);
        hashExists[_evidenceHash] = true;

        emit EvidenceStored(evidenceCount, _caseId, _evidenceHash, msg.sender, block.timestamp);
        return evidenceCount;
    }

    function verifyEvidence(uint256 _evidenceId) external onlyAuthorized {
        require(_evidenceId > 0 && _evidenceId <= evidenceCount, "Invalid evidence ID");
        evidences[_evidenceId].verified = true;
        emit EvidenceVerified(_evidenceId, msg.sender);
    }

    function verifyHash(string memory _hash) external view returns (bool) {
        return hashExists[_hash];
    }

    function getEvidence(uint256 _evidenceId) external view returns (Evidence memory) {
        require(_evidenceId > 0 && _evidenceId <= evidenceCount, "Invalid evidence ID");
        return evidences[_evidenceId];
    }

    function getCaseEvidenceIds(uint256 _caseId) external view returns (uint256[] memory) {
        return caseEvidences[_caseId];
    }
}
