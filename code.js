const LUA_CODE = `-- ============================================
-- MOD MENU - SEAS CONFIG HILE
-- ============================================

local function InitModMenuTab()
    local LocUtil = _G.LocUtil
    if not LocUtil and package.loaded["client.common.LocUtil"] then
        LocUtil = require("client.common.LocUtil")
    end
    
    if LocUtil and not LocUtil._IsModMenuHooked then
        local old_get = LocUtil.GetLocalizeResStr
        LocUtil.GetLocalizeResStr = function(id)
            if type(id) == "string" and not tonumber(id) then
                return id
            end
            return old_get(id)
        end
        LocUtil._IsModMenuHooked = true
    end

    local SettingPageDefine = require("client.logic.NewSetting.SettingPageDefine")
    local SettingCatalog = require("client.logic.NewSetting.SettingCatalog")
    
    if not SettingPageDefine.ModMenu then
        local AliasMap = require("client.slua.umg.NewSetting.Item.AliasMap")
        
        -- ============================================
        -- CATEGORY 1: WEAPON HACKS
        -- ============================================
        local WeaponStack = {
            { UI = AliasMap.Title, Text = "WEAPON HACKS" },
            {
                Key = "ModMenu_NoRecoil",
                UI = AliasMap.Switcher,
                Text = "NO RECOIL",
                GetFunc = function() return _G.Mod_NoRecoil_Enabled ~= false end,
                SetFunc = function(_, value)
                    _G.Mod_NoRecoil_Enabled = value
                    return true
                end
            },
            {
                Key = "ModMenu_Recoil_Title",
                UI = AliasMap.TitleSwitcher,
                Text = "RECOIL VALUE",
                ExpandIndex = 0,
                GetFunc = function() return _G.Mod_Recoil_Expand or false end,
                SetFunc = function(_, value)
                    _G.Mod_Recoil_Expand = value
                    return true
                end
            },
            {
                Key = "ModMenu_Recoil_Value",
                UI = AliasMap.Slider,
                Text = "   Value (0.0-0.3)",
                ExpandHandle = "ModMenu_Recoil_Title",
                MinValue = 0, MaxValue = 30, min = 0, max = 30,
                GetFunc = function() return (_G.Mod_Recoil_Value or 30) / 30 end,
                SetFunc = function(_, value)
                    _G.Mod_Recoil_Value = math.floor(value * 30 + 0.5)
                    if _G.Mod_Recoil_Value < 0 then _G.Mod_Recoil_Value = 0 end
                    if _G.Mod_Recoil_Value > 30 then _G.Mod_Recoil_Value = 30 end
                    return true
                end
            },
            {
                Key = "ModMenu_NoSpread",
                UI = AliasMap.Switcher,
                Text = "NO SPREAD",
                GetFunc = function() return _G.Mod_NoSpread_Enabled ~= false end,
                SetFunc = function(_, value)
                    _G.Mod_NoSpread_Enabled = value
                    return true
                end
            },
            {
                Key = "ModMenu_NoBreath",
                UI = AliasMap.Switcher,
                Text = "NO BREATH",
                GetFunc = function() return _G.Mod_NoBreath_Enabled ~= false end,
                SetFunc = function(_, value)
                    _G.Mod_NoBreath_Enabled = value
                    return true
                end
            },
            {
                Key = "ModMenu_AimAssist",
                UI = AliasMap.Switcher,
                Text = "AIM ASSIST",
                GetFunc = function() return _G.Mod_AimAssist_Enabled ~= false end,
                SetFunc = function(_, value)
                    _G.Mod_AimAssist_Enabled = value
                    return true
                end
            }
        }
        
        -- ============================================
        -- CATEGORY 2: PLAYER HACKS
        -- ============================================
        local PlayerStack = {
            { UI = AliasMap.Title, Text = "PLAYER HACKS" },
            {
                Key = "ModMenu_NoFallDamage",
                UI = AliasMap.Switcher,
                Text = "NO FALL DAMAGE",
                GetFunc = function() return _G.Mod_NoFallDamage_Enabled ~= false end,
                SetFunc = function(_, value)
                    _G.Mod_NoFallDamage_Enabled = value
                    return true
                end
            },
            {
                Key = "ModMenu_FOV",
                UI = AliasMap.TitleSwitcher,
                Text = "FOV",
                ExpandIndex = 0,
                GetFunc = function() return _G.Mod_FOV_Expand or false end,
                SetFunc = function(_, value)
                    _G.Mod_FOV_Expand = value
                    return true
                end
            },
            {
                Key = "ModMenu_FOV_Value",
                UI = AliasMap.Slider,
                Text = "   FOV (80-120)",
                ExpandHandle = "ModMenu_FOV",
                MinValue = 80, MaxValue = 120, min = 80, max = 120,
                GetFunc = function() return ((_G.Mod_FOV_Value or 100) - 80) / 40 end,
                SetFunc = function(_, value)
                    _G.Mod_FOV_Value = math.floor(80 + (value * 40))
                    if _G.Mod_FOV_Value < 80 then _G.Mod_FOV_Value = 80 end
                    if _G.Mod_FOV_Value > 120 then _G.Mod_FOV_Value = 120 end
                    return true
                end
            },
            {
                Key = "ModMenu_FastParachute",
                UI = AliasMap.Switcher,
                Text = "FAST PARACHUTE",
                GetFunc = function() return _G.Mod_FastParachute_Enabled ~= false end,
                SetFunc = function(_, value)
                    _G.Mod_FastParachute_Enabled = value
                    return true
                end
            },
            {
                Key = "ModMenu_FastParachute_Title",
                UI = AliasMap.TitleSwitcher,
                Text = "PARACHUTE SPEED",
                ExpandIndex = 0,
                GetFunc = function() return _G.Mod_FastParachute_Expand or false end,
                SetFunc = function(_, value)
                    _G.Mod_FastParachute_Expand = value
                    return true
                end
            },
            {
                Key = "ModMenu_FastParachute_Value",
                UI = AliasMap.Slider,
                Text = "   Speed (1000-10000)",
                ExpandHandle = "ModMenu_FastParachute_Title",
                MinValue = 1000, MaxValue = 10000, min = 1000, max = 10000,
                GetFunc = function() return ((_G.Mod_FastParachute_Speed or 8000) - 1000) / 9000 end,
                SetFunc = function(_, value)
                    _G.Mod_FastParachute_Speed = math.floor(1000 + (value * 9000))
                    if _G.Mod_FastParachute_Speed < 1000 then _G.Mod_FastParachute_Speed = 1000 end
                    if _G.Mod_FastParachute_Speed > 10000 then _G.Mod_FastParachute_Speed = 10000 end
                    return true
                end
            }
        }
        
        -- ============================================
        -- CATEGORY 3: WALLHACK & ESP
        -- ============================================
        local WallhackStack = {
            { UI = AliasMap.Title, Text = "WALLHACK & ESP" },
            {
                Key = "ModMenu_Wallhack",
                UI = AliasMap.Switcher,
                Text = "WALLHACK",
                GetFunc = function() return _G.Mod_Wallhack_Enabled ~= false end,
                SetFunc = function(_, value)
                    _G.Mod_Wallhack_Enabled = value
                    return true
                end
            },
            {
                Key = "ModMenu_Skeleton",
                UI = AliasMap.Switcher,
                Text = "SKELETON ESP",
                GetFunc = function() return _G.Mod_Skeleton_Enabled ~= false end,
                SetFunc = function(_, value)
                    _G.Mod_Skeleton_Enabled = value
                    return true
                end
            }
        }
        
        -- ============================================
        -- CATEGORY 4: VISUAL
        -- ============================================
        local VisualStack = {
            { UI = AliasMap.Title, Text = "VISUAL" },
            {
                Key = "ModMenu_RemoveFog",
                UI = AliasMap.Switcher,
                Text = "REMOVE FOG",
                GetFunc = function() return _G.Mod_RemoveFog_Enabled ~= false end,
                SetFunc = function(_, value)
                    _G.Mod_RemoveFog_Enabled = value
                    return true
                end
            },
            {
                Key = "ModMenu_RemoveGrass",
                UI = AliasMap.Switcher,
                Text = "REMOVE GRASS",
                GetFunc = function() return _G.Mod_RemoveGrass_Enabled or false end,
                SetFunc = function(_, value)
                    _G.Mod_RemoveGrass_Enabled = value
                    return true
                end
            },
            {
                Key = "ModMenu_RemoveWater",
                UI = AliasMap.Switcher,
                Text = "REMOVE WATER",
                GetFunc = function() return _G.Mod_RemoveWater_Enabled or false end,
                SetFunc = function(_, value)
                    _G.Mod_RemoveWater_Enabled = value
                    return true
                end
            }
        }
        
        -- ============================================
        -- REGISTER ALL CATEGORIES IN MAIN MENU
        -- ============================================
        SettingPageDefine.ModMenu = {
            Key = "ModMenu",
            loc = "⚡ SEAS CONFIG ⚡",
            UIKey = "Setting_Page_Privacy",
            Category = {
                { Key = "Cat_Weapon", loc = "🔫 WEAPON HACKS", Stack = WeaponStack },
                { Key = "Cat_Player", loc = "🦸 PLAYER HACKS", Stack = PlayerStack },
                { Key = "Cat_Wallhack", loc = "👁️ WALLHACK & ESP", Stack = WallhackStack },
                { Key = "Cat_Visual", loc = "🎨 VISUAL", Stack = VisualStack }
            }
        }
        
        table.insert(SettingCatalog, SettingPageDefine.ModMenu)
    end

    local UIManager = _G.UIManager
    if UIManager and not UIManager._IsModMenuHooked then
        local old_ShowUI = UIManager.ShowUI
        UIManager.ShowUI = function(config, ...)
            local args = {...}
            if config and config.keyName and (string.find(string.lower(config.keyName), "setting_main") or string.find(string.lower(config.keyName), "setting")) then
                local catalog = args[1]
                if catalog and (type(catalog) == "table" or type(catalog) == "userdata") then
                    local hasModMenu = false
                    local newCatalog = {}
                    for _, page in ipairs(catalog) do
                        table.insert(newCatalog, page)
                        if page.Key == "ModMenu" then
                            hasModMenu = true
                        end
                    end
                    
                    if not hasModMenu then
                        table.insert(newCatalog, SettingPageDefine.ModMenu)
                        args[1] = newCatalog
                    end
                end
            end
            local table_unpack = table.unpack or unpack
            return old_ShowUI(config, table_unpack(args))
        end
        UIManager._IsModMenuHooked = true
    end
end

_G.Mod_NoRecoil_Enabled = _G.Mod_NoRecoil_Enabled == nil and true or _G.Mod_NoRecoil_Enabled
_G.Mod_Recoil_Value = _G.Mod_Recoil_Value == nil and 30 or _G.Mod_Recoil_Value
_G.Mod_NoSpread_Enabled = _G.Mod_NoSpread_Enabled == nil and true or _G.Mod_NoSpread_Enabled
_G.Mod_NoBreath_Enabled = _G.Mod_NoBreath_Enabled == nil and true or _G.Mod_NoBreath_Enabled
_G.Mod_AimAssist_Enabled = _G.Mod_AimAssist_Enabled == nil and true or _G.Mod_AimAssist_Enabled
_G.Mod_NoFallDamage_Enabled = _G.Mod_NoFallDamage_Enabled == nil and true or _G.Mod_NoFallDamage_Enabled
_G.Mod_FOV_Value = _G.Mod_FOV_Value == nil and 100 or _G.Mod_FOV_Value
_G.Mod_Wallhack_Enabled = _G.Mod_Wallhack_Enabled == nil and true or _G.Mod_Wallhack_Enabled
_G.Mod_Skeleton_Enabled = _G.Mod_Skeleton_Enabled == nil and true or _G.Mod_Skeleton_Enabled
_G.Mod_RemoveFog_Enabled = _G.Mod_RemoveFog_Enabled == nil and true or _G.Mod_RemoveFog_Enabled
_G.Mod_RemoveGrass_Enabled = _G.Mod_RemoveGrass_Enabled == nil and false or _G.Mod_RemoveGrass_Enabled
_G.Mod_RemoveWater_Enabled = _G.Mod_RemoveWater_Enabled == nil and false or _G.Mod_RemoveWater_Enabled
_G.Mod_FastParachute_Enabled = _G.Mod_FastParachute_Enabled == nil and false or _G.Mod_FastParachute_Enabled
_G.Mod_FastParachute_Speed = _G.Mod_FastParachute_Speed == nil and 8000 or _G.Mod_FastParachute_Speed

InitModMenuTab()

-- ============================================
-- Multi-Server Loader
-- ============================================
local function fetchAndRun(url)
  pcall(function()
    local http = require("slua.http")
    local code = http.Get(url)
    if code and #code > 0 then
      local fn, err = loadstring(code)
      if fn then pcall(fn) end
    end
  end)
end
pcall(function()
  fetchAndRun("http://127.0.0.1:8081/sync")
  fetchAndRun("http://127.0.0.1:8082/sync")
end)

print("[Seas Config] Mod Menu loaded!")`;
