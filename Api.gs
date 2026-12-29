/**
 * SIPU API bridge untuk frontend Vercel.
 * Tambahkan sebagai file baru Api.gs; jangan hapus Code.gs.
 */
function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var method = String(body.method || '');
    var args = Array.isArray(body.args) ? body.args : [];
    var handlers = {
      getAuthBootstrap:getAuthBootstrap,
      initializeFirstAdmin:initializeFirstAdmin,
      loginUser:loginUser,
      logoutUser:logoutUser,
      changeUserPassword:changeUserPassword,
      getInitialAppData:getInitialAppData,
      saveSettings:saveSettings,
      listDriveFolderImages:listDriveFolderImages,
      selectDriveFileAsSetting:selectDriveFileAsSetting,
      uploadImageToDrive:uploadImageToDrive,
      saveRoomConfig:saveRoomConfig,
      saveSiswa:saveSiswa,
      importSiswaBatch:importSiswaBatch,
      deleteSiswaBatch:deleteSiswaBatch,
      savePanitia:savePanitia,
      importPanitiaBatch:importPanitiaBatch,
      deletePanitiaBatch:deletePanitiaBatch,
      generateJadwalPengawasan:generateJadwalPengawasan,
      clearJadwalPengawasan:clearJadwalPengawasan,
      saveJadwalRow:saveJadwalRow,
      deleteJadwalRow:deleteJadwalRow,
      exportBackupData:exportBackupData,
      saveRoomBoard:saveRoomBoard,
      restoreBackupData:restoreBackupData
    };
    if (!handlers[method]) throw new Error('Metode API tidak diizinkan.');
    var result = handlers[method].apply(null, args);
    return ContentService.createTextOutput(JSON.stringify({success:true,result:result}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      success:false,error:String(err && err.message ? err.message : err)
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
