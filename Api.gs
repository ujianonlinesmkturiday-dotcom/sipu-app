/**
 * SIPU API bridge untuk frontend Vercel.
 * Tambahkan sebagai file baru Api.gs; jangan hapus Code.gs.
 */
function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var method = String(body.method || '');
    var args = Array.isArray(body.args) ? body.args : [];
    var allowed = {
      getAuthBootstrap:1, initializeFirstAdmin:1, loginUser:1, logoutUser:1,
      changeUserPassword:1, getInitialAppData:1, saveSettings:1,
      listDriveFolderImages:1, selectDriveFileAsSetting:1, uploadImageToDrive:1,
      saveRoomConfig:1, saveSiswa:1, importSiswaBatch:1, deleteSiswaBatch:1,
      savePanitia:1, importPanitiaBatch:1, deletePanitiaBatch:1,
      generateJadwalPengawasan:1, clearJadwalPengawasan:1, saveJadwalRow:1,
      deleteJadwalRow:1, exportBackupData:1, saveRoomBoard:1, restoreBackupData:1
    };
    if (!allowed[method] || typeof this[method] !== 'function') {
      throw new Error('Metode API tidak diizinkan.');
    }
    var result = this[method].apply(this, args);
    return ContentService.createTextOutput(JSON.stringify({success:true,result:result}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      success:false,error:String(err && err.message ? err.message : err)
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
