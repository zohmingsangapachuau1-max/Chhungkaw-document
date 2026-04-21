function handleUpload(memberName) {
    // 1. Input ID zawnna
    let inputId = "";
    if(memberName === 'PC.Zoramliana') inputId = 'file-paber';
    else if(memberName === 'C.Zirsangliani') inputId = 'file-nuber';
    else if(memberName === 'PC.Zohmingsanga') inputId = 'file-fate1';
    else if(memberName === 'Zodingpuii Pachuau') inputId = 'file-fate2';
    else if(memberName === 'PC.Zoremsiama') inputId = 'file-fate3';
    else if(memberName === 'PC.Zodintluanga') inputId = 'file-fate4';
    else if(memberName === 'PC.Zomuanpuia') inputId = 'file-fate5';
    else if(memberName === 'Zorinpuii') inputId = 'file-fate6';
    const fileInput = document.getElementById(inputId);
    const file = fileInput.files[0];

    if (!file) {
        alert("Khawngaihin " + memberName + " tan file thlang hmasa rawh.");
        return;
    }

    // 2. File chu 'Text' ah kan chantir ang (FileReader)
    const reader = new FileReader();
    reader.onload = function(e) {
        const fileData = e.target.result; // Hei hi file "content" chu a ni
        
        try {
            // LocalStorage-ah hming leh file content kan dah ang
            const fileObject = {
                name: file.name,
                type: file.type,
                data: fileData
            };
            
            localStorage.setItem('doc_' + memberName, JSON.stringify(fileObject));
            alert(memberName + " document (" + file.name + ") kha browser-ah dah a ni ta!");
        } catch (err) {
            alert("File a lian lutuk a, a leng lo a ni! (PDF te tak te chauh a leng ang)");
        }
    };
    
    reader.readAsDataURL(file);
}

// 3. Document dah tawh enna (Download)
function viewDocument(memberName) {
    const savedDoc = localStorage.getItem('doc_' + memberName);
    
    if (savedDoc) {
        const fileObject = JSON.parse(savedDoc);
        const link = document.createElement('a');
        link.href = fileObject.data;
        link.download = fileObject.name;
        link.click(); // File kha a rawn download (open) nghal ang
    } else {
        alert(memberName + " tan hian document dah a la awm lo.");
    }
}